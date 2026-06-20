export default class Mesh{

    constructor(

    gl,

    vertices,

    stride=3

){

        this.gl=gl;

        this.vertexCount=

        vertices.length/stride;

        this.vao=

            gl.createVertexArray();

        gl.bindVertexArray(

            this.vao

        );

        this.vbo=

            gl.createBuffer();

        gl.bindBuffer(

            gl.ARRAY_BUFFER,

            this.vbo

        );

        gl.bufferData(

            gl.ARRAY_BUFFER,

            new Float32Array(
                vertices
            ),

            gl.STATIC_DRAW

        );

        gl.enableVertexAttribArray(
            0
        );

        gl.vertexAttribPointer(

            0,

            3,

            gl.FLOAT,

            false,

            stride*4,

            0

        );

        gl.bindVertexArray(
            null
        );

    }

    bind(){

        this.gl.bindVertexArray(

            this.vao

        );

    }

    unbind(){

        this.gl.bindVertexArray(
            null
        );

    }

    draw(){

        this.bind();

        this.gl.drawArrays(

            this.gl.TRIANGLES,

            0,

            this.vertexCount

        );

        this.unbind();

    }

    dispose(){

        this.gl.deleteBuffer(
            this.vbo
        );

        this.gl.deleteVertexArray(
            this.vao
        );

    }

}