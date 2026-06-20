export default class Shader{

    constructor(gl,vsSource,fsSource){

        this.gl=gl;

        const vs=
            this.compile(
                gl.VERTEX_SHADER,
                vsSource
            );

        const fs=
            this.compile(
                gl.FRAGMENT_SHADER,
                fsSource
            );

        this.program=
            gl.createProgram();

        gl.attachShader(
            this.program,
            vs
        );

        gl.attachShader(
            this.program,
            fs
        );

        gl.linkProgram(
            this.program
        );

        if(
            !gl.getProgramParameter(
                this.program,
                gl.LINK_STATUS
            )
        ){

            console.error(
                gl.getProgramInfoLog(
                    this.program
                )
            );

        }

    }

    compile(type,source){

        const shader=
            this.gl.createShader(
                type
            );

        this.gl.shaderSource(
            shader,
            source
        );

        this.gl.compileShader(
            shader
        );

        if(
            !this.gl.getShaderParameter(
                shader,
                this.gl.COMPILE_STATUS
            )
        ){

            console.error(
                this.gl.getShaderInfoLog(
                    shader
                )
            );

        }

        return shader;
    }

    use(){

        this.gl.useProgram(
            this.program
        );

    }

}