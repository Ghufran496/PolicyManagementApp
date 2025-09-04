export interface Policy {
  PolicyNumber: number;
  PolicyHolder: PolicyDetails;
}

export interface PolicyDetails {
  Name: string;
  Age: number;
  Gender: Gender;
}

export enum Gender {
  Male = 0,
  Female = 1
}
