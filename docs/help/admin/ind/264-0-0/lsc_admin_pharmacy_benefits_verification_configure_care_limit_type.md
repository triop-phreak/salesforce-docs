---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc77a46ea85fdcb746e0e8ccf76e2f1ac9f4122d1d2b095e9cbdf88f63cddf9f
title: Configure Care Limit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_configure_care_limit_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_care_limit_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231c2606b810d266deb8e97a2fbea6e56418d27f3538413d0a1005bf2e28d5fd
description: To use Pharmacy Benefits Verification, you must define care limit types such as co-pay, co-insurance, and many more to determine the pharmacy benefits that are available to a patient.
products:
  - Life Sciences
release: "264"
---
# Configure Care Limit Type

To use Pharmacy Benefits Verification, you must define care limit types such as co-pay, co-insurance, and many more to determine the pharmacy benefits that are available to a patient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123808e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123808e66 ">To create a care limit type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123808e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The pharmacy benefits that we see in the verification response have to be set up as new care limit types

  
| Name | Limit Type | Description |
| --- | --- | --- |
| CoPay | copay | Amount to be collected from the policyholder to satisfy a per prescription copay. |
| CoInsurance | coinsurance | Amount to be collected from a policyholder to satisfy a per prescription coinsurance. |
| Deductibles | deductibles | Amount to be collected from the policyholder before the insurance starts covering costs for covered services. |
| DeductiblesApplied | deductiblesapplied | Amount of out-of-pocket expenses to be counted towards satisfying the annual deductible, which contributes to reaching the threshold for insurance coverage to begin. |
| DeductiblesMet | deductiblesmet | Represents the full deductible amount that the policyholder has paid, after which the insurance begins to share in the cost of covered services as per the terms of the plan. |
| InfusionCoInsurance | infusioncoinsurance | Amount to be collected from the policyholder to satisfy a per infusion therapy coinsurance. |
| InfusionCoPay | infusioncopay | Amount to be collected from the policyholder to satisfy a per infusion therapy copay. |
| Ltm | ltm | Represents the maximum amount an insurance policy will pay for covered services over the lifetime of the policyholder. After this limit is reached, the policyholder is responsible for all additional costs. |
| OopMax | oopmax | Represents the maximum amount a policyholder is required to pay out-of-pocket for covered healthcare services in a plan year. After this limit is reached, the insurance company covers 100% of the costs for covered services for the remainder of the plan year. |
| OopMaxMet | oopmaxmet | Represents the maximum amount a policyholder has paid from out-of-pocket for covered healthcare services in a plan year. After this stage all additional costs for covered services are now fully covered by the insurance for the rest of the plan year. |
| OutOfPocketApplied | outofpocketapplied | Represents the maximum amount a policyholder is required to pay out-of-pocket for covered healthcare services in a plan year. After this limit is reached, the insurance company covers 100% of the costs for covered services for the remainder of the plan year. |
| RemainingLtm | remainingltm | Represents the amount of coverage still available under an insurance policy for covered services over the lifetime of the policyholder, after deductibles and previous claims have been accounted for. |
| Total | total | Represents the amount of coverage provided by the insurance policy for all covered services within a specified period or for the policyholder’s lifetime. |

1. From Setup, in the Quick Find box, enter Care Limit Type, and then under Benefits Verification, select **Care Limit Type**.
2. Click **New Care Limit Type**.
3. Enter the label.
4. Enter CoPay as the name and copay as the limit type.
5. In Metric Type, select the unit by which the benefit limit is measured.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Select **Money** if the limit is on the amount that is billed. If the limit can’t be measured in terms of money, time, or amount, select **Text** so that the user can type a description.
6. Repeat the steps for all the care limit types listed in the table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note In the limit type field, save all the care limit types exactly as is. These limit types are required to initiate the verification request and to view the current benefits in the benefits summary section. Based on the requirements of the organization, admins can additionally customize the benefits summary section and use any limit types from the [Health Information Knowledgebase](https://hl7.org/fhir/us/carin-rtpbc/2020Feb/ValueSet-carin-rtpbc-patient-pay-type-value-set.html).