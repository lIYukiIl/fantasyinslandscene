export default class Vec3{

    constructor(x=0,y=0,z=0){

        this.x=x;
        this.y=y;
        this.z=z;

    }

    clone(){

        return new Vec3(
            this.x,
            this.y,
            this.z
        );

    }

    set(x,y,z){

        this.x=x;
        this.y=y;
        this.z=z;

        return this;

    }

    add(v){

        return new Vec3(
            this.x+v.x,
            this.y+v.y,
            this.z+v.z
        );

    }

    sub(v){

        return new Vec3(
            this.x-v.x,
            this.y-v.y,
            this.z-v.z
        );

    }

    multiplyScalar(s){

        return new Vec3(
            this.x*s,
            this.y*s,
            this.z*s
        );

    }

    divideScalar(s){

        return new Vec3(
            this.x/s,
            this.y/s,
            this.z/s
        );

    }

    negate(){

        return new Vec3(
            -this.x,
            -this.y,
            -this.z
        );

    }

    length(){

        return Math.sqrt(

            this.x*this.x+
            this.y*this.y+
            this.z*this.z

        );

    }

    normalize(){

        const len=this.length();

        if(len<0.00001){

            return new Vec3();

        }

        return this.divideScalar(len);

    }

    static dot(a,b){

        return(

            a.x*b.x+
            a.y*b.y+
            a.z*b.z

        );

    }

    static cross(a,b){

        return new Vec3(

            a.y*b.z-a.z*b.y,

            a.z*b.x-a.x*b.z,

            a.x*b.y-a.y*b.x

        );

    }

}