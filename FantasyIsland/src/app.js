import Shader from "./core/Shader.js";
import Mat4 from "./math/Mat4.js";

import Camera from "./core/Camera.js";
import Input from "./core/Input.js";

import FantasyIslandScene from "./scene/FantasyIslandScene.js";

import Collision from "./core/Collision.js";

const canvas =
document.getElementById(
    "glCanvas"
);

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const gl =
canvas.getContext(
    "webgl2"
);

if(!gl){

    alert(
        "WebGL2 Not Supported"
    );

    throw new Error(
        "WebGL2 Not Supported"
    );
}

gl.enable(
    gl.DEPTH_TEST
);

const camera =
new Camera(canvas);

const input =
new Input();

const scene =
new FantasyIslandScene(gl);

const vs = `#version 300 es

layout(location=0)
in vec3 aPosition;

uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;

out vec3 vWorldPos;

void main(){

    vec4 worldPos =

        uModel *
        vec4(
            aPosition,
            1.0
        );

    vWorldPos =
        worldPos.xyz;

    gl_Position =

        uProjection *
        uView *
        worldPos;

}
`;

const fs = `#version 300 es

precision mediump float;

uniform vec3 uColor;
uniform vec3 uSunPos;

in vec3 vWorldPos;

out vec4 fragColor;

void main(){

    vec3 lightDir =

        normalize(
            uSunPos -
            vWorldPos
        );

    float diffuse =

        max(
            lightDir.y,
            0.2
        );

    vec3 color =

        uColor *
        diffuse;

    fragColor =

        vec4(
            color,
            1.0
        );

}
`;

const shader =
new Shader(
    gl,
    vs,
    fs
);

function updateCamera(){

    if(input.pressed("w"))
        camera.moveForward();

    if(input.pressed("s"))
        camera.moveBackward();

    if(input.pressed("a"))
        camera.moveLeft();

    if(input.pressed("d"))
        camera.moveRight();

}

let lastTime = 0;

function render(time){

    const deltaTime =
        time - lastTime;

    lastTime = time;

    scene.update(
        deltaTime
    );

    updateCamera();

    

    gl.viewport(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const dayFactor =

        Math.max(

            scene.sun
                .transform
                .position.y,

            0

        ) / 12.0;

    gl.clearColor(

        0.05 +
        dayFactor * 0.45,

        0.05 +
        dayFactor * 0.55,

        0.15 +
        dayFactor * 0.75,

        1.0

    );

    gl.clear(

        gl.COLOR_BUFFER_BIT |
        gl.DEPTH_BUFFER_BIT

    );

    shader.use();

    gl.uniform3f(

        gl.getUniformLocation(
            shader.program,
            "uSunPos"
        ),

        scene.sun.transform.position.x,
        scene.sun.transform.position.y,
        scene.sun.transform.position.z

    );

    const view =
        camera.getViewMatrix();

    const projection =
        Mat4.perspective(

            Math.PI/4,

            canvas.width /
            canvas.height,

            0.1,

            100

        );

    gl.uniformMatrix4fv(

        gl.getUniformLocation(
            shader.program,
            "uView"
        ),

        false,

        view

    );

    gl.uniformMatrix4fv(

        gl.getUniformLocation(
            shader.program,
            "uProjection"
        ),

        false,

        projection

    );

    for(const obj of scene.objects){

        gl.uniformMatrix4fv(

            gl.getUniformLocation(
                shader.program,
                "uModel"
            ),

            false,

            obj.transform
                .getModelMatrix()

        );

        gl.uniform3fv(

            gl.getUniformLocation(
                shader.program,
                "uColor"
            ),

            obj.color

        );

        obj.mesh.draw();

    }

    requestAnimationFrame(
        render
    );

}

requestAnimationFrame(
    render
);