import { Component, OnInit } from '@angular/core';
import { Gender, Policy, PolicyDetails } from '../../common/models/policy.model';
import { PolicyService } from '../../common/services/policy.service';
import { DatastoreService } from '../../common/services/datastore.service';
import { Observable, Subject } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-view-policy',
  standalone: false,
  templateUrl: './view-policy.component.html',
  styleUrl: './view-policy.component.scss',
})
export class ViewPolicyComponent implements OnInit {
  policyList: Policy[] = [];
  readonly destroy$ = new Subject();
  newPolicy: Policy = {
    PolicyNumber: 123456,
    PolicyHolder: {
      Name: 'Michell Johnson',
      Age: 63,
      Gender: Gender.Male,
    },
  };

  holderUpdate: Policy = {
    PolicyNumber: 355679,
    PolicyHolder: {
      Name: 'Michell Johnson',
      Age: 63,
      Gender: Gender.Male,
    },
  };

  constructor(
    private policyService: PolicyService,
    private dataService: DatastoreService
  ) {}

  ngOnInit(): void {
    this.viewPolicies();
  }

  viewPolicies() {
    this.policyService
      .getPolicyDetails()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log(this.dataService.getPolicyData());
          this.policyList = this.dataService.getPolicyData();
        },
        error: (err: any) => {
          console.error(err);
        },
      });
  }

  createPolicy(policy: Policy) {
    this.policyService
      .addPolicy(policy)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log(this.dataService.getPolicyData());
          this.policyList = this.dataService.getPolicyData();
        },
        error: (err: any) => {
          console.error(err);
        },
      });
  }

  editPolicy(policyid: number, policyholder: Policy) {
    this.policyService
      .updatePolicy(policyid, policyholder)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log(this.dataService.getPolicyData());
          this.policyList = this.dataService.getPolicyData();
        },
        error: (err: any) => {
          console.error(err);
        },
      });
  }

  deletePolicy(policyno: number) {
    this.policyService
      .deletePolicy(policyno)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          console.log(this.dataService.getPolicyData());
          this.policyList = this.dataService.getPolicyData();
        },
        error: (err: any) => {
          console.error(err);
        },
      });
  }
}
/*getAllPreValueInputs() {
    this.ispassportPreValuesLoading = true;
    this.manageAlertsService.clearAlert();
    this.newPassportInputService
      .getAllPassportPreValues()
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        {
          next: () => {
            this.assignPreValueInputs();
            this.ispassportPreValuesLoading = false;
          },
          error: (err) => {
            console.error(err);
            this.ispassportPreValuesLoading = false;
            // show error
            this.manageAlertsService.throwAlert({
              text: 'Failed to get passport pre values data. Please try again!',
              type: 'danger',
            });
          },
        }
      );
  }*/
