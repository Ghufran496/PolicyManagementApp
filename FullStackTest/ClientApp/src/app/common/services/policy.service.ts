import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { HttpService } from './http.service';
import { DatastoreService } from './datastore.service';
import { Policy, PolicyDetails } from '../models/policy.model';

@Injectable({
  providedIn: 'root',
})
export class PolicyService {
  constructor(
    private httpService: HttpService,
    private datastoreService: DatastoreService
  ) {}

  getPolicyDetails(): Observable<Policy[] | any> {
    return this.httpService.getPolicyData().pipe(
      map((res: Policy[]) => {
        this.datastoreService.setPolicyData(res);
        console.log(res);
        return res;
      })
    );
  }

  addPolicy(policynew: Policy): Observable<Policy[] | any> {
    return this.httpService.addPolicyData(policynew).pipe(
      map((res: any) => {
        this.datastoreService.setPolicyData(res);
        return res;
      })
    );
  }

  updatePolicy(
    policyid: number,
    policyholder: Policy
  ): Observable<Policy[] | any> {
    return this.httpService.updatePolicyData(policyid, policyholder).pipe(
      map((res: any) => {
        this.datastoreService.setPolicyData(res);
        return res;
      })
    );
  }

  deletePolicy(policyNo: number): Observable<Policy[] | any> {
    return this.httpService.deletePolicyData(policyNo).pipe(
      map((res: any) => {
        this.datastoreService.setPolicyData(res);
        return res;
      })
    );
  }
}
