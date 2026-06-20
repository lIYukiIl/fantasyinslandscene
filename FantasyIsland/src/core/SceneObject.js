import Transform from "./Transform.js";

export default class SceneObject{

    constructor(mesh,color=[1,1,1,1]){

        this.mesh=mesh;

        this.transform=
            new Transform();

        this.color=color;

        this.visible=true;

        this.transparent=

            color.length>=4 &&

            color[3]<1.0;

        this.collider=null;

    }

}