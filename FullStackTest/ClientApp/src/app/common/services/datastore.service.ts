import { Injectable } from '@angular/core';
import { Policy } from '../models/policy.model';

@Injectable({
  providedIn: 'root',
})
export class DatastoreService {
  private policyData: Policy[] = [];

  constructor() {}

  setPolicyData(resPolicy: Policy[]) {
    this.policyData = resPolicy;
  }

  getPolicyData() {
    return this.policyData;
  }
}
