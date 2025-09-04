import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Policy, PolicyDetails } from '../models/policy.model';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  /*httpCont = {
    get: 'Policy',
    Update: 'USER',
    Guest: 'GUEST',
  };*/
  constructor(private httpClient: HttpClient) {}

  getPolicyData(): Observable<any> {
    let apiURL: string = environment.apiUrl + environment.apiFragment + 'Get';
    console.log(apiURL);
    let headers = new HttpHeaders();
    return this.httpClient.get<any>(apiURL, { headers });
  }

  addPolicyData(policynew: Policy): Observable<any> { 
    let apiURL: string = environment.apiUrl + environment.apiFragment + 'Create';
    console.log(apiURL);
    console.log(policynew);
  
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
  
    return this.httpClient.post(apiURL, JSON.stringify(policynew), { headers });
  }

  updatePolicyData(
    policyid: number,
    policyholder: Policy
  ): Observable<any> {
    let apiURL: string =
      environment.apiUrl + environment.apiFragment + 'Update?id=' + policyid;
    console.log(apiURL);
    console.log(policyholder);
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.httpClient.put(apiURL, policyholder, { headers });
  }

  deletePolicyData(policyid: number): Observable<any> {
    console.log(policyid);
    let apiURL: string =
      environment.apiUrl + environment.apiFragment + 'Delete?id=' + policyid;
    console.log(apiURL);
    let headers = new HttpHeaders();
    return this.httpClient.delete(apiURL, { headers });
  }
}
