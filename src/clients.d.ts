export declare namespace grclients{
  interface Client{
    clientName:string;
    mcVersionNumber:[number,number,number,];
    clientBuild:number;
    buildDate:Intl.DateTimeFormat;
    isVerified:boolean;
  }
}