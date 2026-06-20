import Vec3 from "../math/Vec3.js";
import Mat4 from "../math/Mat4.js";

export default class Transform{

    constructor(){

        this.position=new Vec3();

        this.rotation=new Vec3();

        this.scale=new Vec3(
            1,
            1,
            1
        );

    }

    getModelMatrix(){

        return Mat4.compose(

            this.position,

            this.rotation,

            this.scale

        );

    }

}