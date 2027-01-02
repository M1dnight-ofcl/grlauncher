export declare namespace grclients{
  interface Client{
    clientName:string;
    mcVersionNumber:[number,number,number,];
    clientBuild:number;
    buildDate:Date;
    isVerified:boolean;
  }
}