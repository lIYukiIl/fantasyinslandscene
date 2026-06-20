import Vec3 from "../math/Vec3.js";
import Mat4 from "../math/Mat4.js";

export default class Camera{

    constructor(){

        this.position=

            new Vec3(
                0,
                2,
                8
            );

        this.front=

            new Vec3(
                0,
                0,
                -1
            );

        this.up=

            new Vec3(
                0,
                1,
                0
            );

        this.yaw=-90;

        this.pitch=0;

        this.speed=0.08;

        this.sensitivity=0.12;

    }

    update(input){

        this.yaw+=

            input.mouseDX*
            this.sensitivity;

        this.pitch-=

            input.mouseDY*
            this.sensitivity;

        if(this.pitch>89){

            this.pitch=89;

        }

        if(this.pitch<-89){

            this.pitch=-89;

        }

        const yaw=

            this.yaw*
            Math.PI/180;

        const pitch=

            this.pitch*
            Math.PI/180;

        this.front=

            new Vec3(

                Math.cos(yaw)*
                Math.cos(pitch),

                Math.sin(pitch),

                Math.sin(yaw)*
                Math.cos(pitch)

            ).normalize();

        const right=

            Vec3.cross(
                this.up,

                this.front

            ).normalize();

        if(input.pressed("w")){

            this.position=

                this.position.add(

                    this.front.multiplyScalar(

                        this.speed

                    )

                );

        }

        if(input.pressed("s")){

            this.position=

                this.position.sub(

                    this.front.multiplyScalar(

                        this.speed

                    )

                );

        }

        if(input.pressed("a")){

            this.position=

                this.position.add(

                    right.multiplyScalar(

                        this.speed

                    )

                );

        }

        if(input.pressed("d")){

            this.position=

                this.position.sub(

                    right.multiplyScalar(

                        this.speed

                    )

                );

        }

        input.resetMouse();

    }

    getViewMatrix(){

        return Mat4.lookAt(

            this.position,

            this.position.add(

                this.front

            ),

            this.up

        );

    }

}