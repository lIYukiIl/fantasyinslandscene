export default class Collision{

    static aabb(point,obj){

        if(

            obj.collider==null

        ){

            return false;

        }

        const c=obj.collider;

        const p=obj.transform.position;

        return(

            point.x>

            p.x-c.width*0.5 &&

            point.x<

            p.x+c.width*0.5 &&

            point.z>

            p.z-c.depth*0.5 &&

            point.z<

            p.z+c.depth*0.5

        );

    }

}