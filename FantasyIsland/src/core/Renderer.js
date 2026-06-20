export default class Renderer{

    constructor(gl,shader){

        this.gl=gl;

        this.shader=shader;

        this.opaque=[];

        this.transparent=[];

    }

    begin(){

        this.opaque.length=0;

        this.transparent.length=0;

    }

    submit(object){

        if(!object.visible){

            return;

        }

        if(object.transparent){

            this.transparent.push(
                object
            );

        }

        else{

            this.opaque.push(
                object
            );

        }

    }

    render(camera,projection){

        const gl=this.gl;

        this.shader.use();

        gl.uniformMatrix4fv(

            this.shader.getUniform(
                "uView"
            ),

            false,

            camera.getViewMatrix()

        );

        gl.uniformMatrix4fv(

            this.shader.getUniform(
                "uProjection"
            ),

            false,

            projection

        );

        //
        // 不透明物体
        //
        gl.disable(
            gl.BLEND
        );

        for(const obj of this.opaque){

            this.drawObject(obj);

        }

        //
        // 透明物体
        //
        gl.enable(
            gl.BLEND
        );

        gl.blendFunc(

            gl.SRC_ALPHA,

            gl.ONE_MINUS_SRC_ALPHA

        );

        for(const obj of this.transparent){

            this.drawObject(obj);

        }

        gl.disable(
            gl.BLEND
        );

    }

    drawObject(obj){

        const gl=this.gl;

        gl.uniformMatrix4fv(

            this.shader.getUniform(
                "uModel"
            ),

            false,

            obj.transform.getModelMatrix()

        );

        gl.uniform4fv(

            this.shader.getUniform(
                "uColor"
            ),

            obj.color

        );

        obj.mesh.draw();

    }

}