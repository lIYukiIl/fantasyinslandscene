import Vec3 from "./Vec3.js";

export default class Mat4{

    static identity(){

        return new Float32Array([

            1,0,0,0,
            0,1,0,0,
            0,0,1,0,
            0,0,0,1

        ]);

    }

    static multiply(a,b){

        const out=new Float32Array(16);

        for(let c=0;c<4;c++){

            for(let r=0;r<4;r++){

                out[c*4+r]=

                    a[0*4+r]*b[c*4+0]+
                    a[1*4+r]*b[c*4+1]+
                    a[2*4+r]*b[c*4+2]+
                    a[3*4+r]*b[c*4+3];

            }

        }

        return out;

    }

    static translate(x,y,z){

        const m=this.identity();

        m[12]=x;
        m[13]=y;
        m[14]=z;

        return m;

    }

    static scale(x,y,z){

        const m=this.identity();

        m[0]=x;
        m[5]=y;
        m[10]=z;

        return m;

    }

    static rotateX(rad){

        const c=Math.cos(rad);
        const s=Math.sin(rad);

        return new Float32Array([

            1,0,0,0,
            0,c,s,0,
            0,-s,c,0,
            0,0,0,1

        ]);

    }

    static rotateY(rad){

        const c=Math.cos(rad);
        const s=Math.sin(rad);

        return new Float32Array([

            c,0,-s,0,
            0,1,0,0,
            s,0,c,0,
            0,0,0,1

        ]);

    }

    static rotateZ(rad){

        const c=Math.cos(rad);
        const s=Math.sin(rad);

        return new Float32Array([

            c,s,0,0,
            -s,c,0,0,
            0,0,1,0,
            0,0,0,1

        ]);

    }

    static perspective(fovy,aspect,near,far){

        const f=1/Math.tan(fovy/2);

        const nf=1/(near-far);

        return new Float32Array([

            f/aspect,0,0,0,

            0,f,0,0,

            0,0,
            (far+near)*nf,
            -1,

            0,0,
            2*far*near*nf,
            0

        ]);

    }

    static lookAt(eye,target,up){

        const z=

            eye
            .sub(target)
            .normalize();

        const x=

            Vec3
            .cross(
                up,
                z
            )
            .normalize();

        const y=

            Vec3
            .cross(
                z,
                x
            );

        return new Float32Array([

            x.x,y.x,z.x,0,

            x.y,y.y,z.y,0,

            x.z,y.z,z.z,0,

            -Vec3.dot(
                x,
                eye
            ),

            -Vec3.dot(
                y,
                eye
            ),

            -Vec3.dot(
                z,
                eye
            ),

            1

        ]);

    }

    static compose(position,rotation,scale){

        const T=

            this.translate(

                position.x,
                position.y,
                position.z

            );

        const RX=
            this.rotateX(rotation.x);

        const RY=
            this.rotateY(rotation.y);

        const RZ=
            this.rotateZ(rotation.z);

        const S=

            this.scale(

                scale.x,
                scale.y,
                scale.z

            );

        const R=

            this.multiply(

                RY,

                this.multiply(

                    RX,

                    RZ

                )

            );

        return this.multiply(

            T,

            this.multiply(

                R,

                S

            )

        );

    }

}