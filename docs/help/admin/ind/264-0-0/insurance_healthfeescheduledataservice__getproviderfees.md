---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d274dc62d62b1d6ec1e8c144330dc312afbf80f539c740a0f9c32f712f82752
title: HealthFeeScheduleDataService:getProviderFees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_healthfeescheduledataservice__getproviderfees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_healthfeescheduledataservice__getproviderfees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afea158d3328460e963900a644e0e38365f2328a662c61096a6230f775579be1
description: Use this service to retrieve data from the given provider fee schedule and use the supplied date to determine the appropriate base fee schedule version.
products:
  - Insurance
release: "264"
---
# HealthFeeScheduleDataService:getProviderFees

Use this service to retrieve data from the given provider fee schedule and use the supplied date to determine the appropriate base fee schedule version.

Class: `HealthFeeScheduleDataService`

Method: `getProviderFees`

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important This service is retired from Vlocity Health and Insurance Spring '22 release and onward.

## How It Works

1. The service takes a `providerFeeSchedId`, determines which `FeeSchedule__c` it is associated with, and what the currently active version of that `FeeSchedule__c` is for a given date.
2. Services uses the `executionDateTime`t option as the given date. If `executionDateTime` has no value, the service uses the current date.
3. The service then retrieves the list of base fees from the `FeeSchedule__c`. If offset has value, the next 2,000 rows after the specified offset will be returned. Otherwise, the first 2,000 rows will be returned.
4. The list of `ProviderFeeScheduleEntry__c` for the given `providerFeeSchedId` is retrieved.
5. Service then computes the provider fees in one of two ways:
    
    - If the base fee has a matching entry in the `ProviderFeeScheduleEntry__c`, the service looks at `FeeType_c` along with Additional Amount and Rate Factor. The value of `AdditionalAmount__c` is added to the base fee. The value of `RateFactor__c` is multiplied to the base fee and divided by 100.
    - If the base fee has no matching entry in the `ProviderFeeScheduleEntry__c`, the provider fee is the same as the base fee.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159070e152">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159070e158">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e152 ">
              <p style="margin-bottom:0;">
                <code>providerFeeSchedId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e158 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the provider fee schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e152 ">
              <p style="margin-bottom:0;">
                <code>executionDateTime</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e158 ">
              <p>Optional</p>
              <p>Date specified determines which enabled version
                of the schedule is selected.</p>
              <p style="margin-bottom:0;">Format:
                <code>DD/MM/YYYY</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e152 ">
              <p style="margin-bottom:0;">
                <code>retrieveOptions</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159070e158 ">
              <p>Optional</p>
              <p>Key value pair.</p>
              <p>offset:
                &lt;<em>value</em>&gt;</p>
              <p>where
                <em>value</em> = fee schedule column that has the procedure
                code column mapping type applied to it.
              </p>
              <p>Used to determine
                where the returned rows of procedure codes will start.</p>
              <p>With no
                value, service returns the first 2,000 values from the base fee
                schedule.</p>
              <p>If a value is provided, the next 2,000 rows after
                the procedure code value (that is to say, below it) are returned. The rows
                before/above the value are not returned. In any case, only 2,000 rows are
                returned.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> Returned data sorting order is presently based on ascending procedure code hash values, not by procedure code. For example, procedure code ABC with hash value 789 would come after procedure code DEF with hash value 456.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The following sample input JSON shows the inputs the service uses:

```
{ 
   "providerFeeSchedId":"a444P000001H44GQAS",
   "executionDateTime":11/25/2019,
   "retrieveOptions":{ 
      "offset":"99215"
   }
}
```

## Output JSON

The service returns an output JSON of base fee schedule data, based on the `providerFeeSchedId` and options provided:

```
{ 
   "providerFees":[ 
      { 
         "Provider-Non-Facility Price":0.05,
         "Provider-Facility Price":0.05,
         "Description":"99215",
         "Facility Price":1,
         "Non-Facility Price":1,
         "Procedure Code":"99215",
         "deleted":false,
         "versionEnabled":true,
         "versionId":"a1I6F00000nM7LxUAK",
         "Name":"9952ac9010c8edba8ee0f2b4e80793e0",
         "vLineItemId":"a1H6F000006SvT8UAK"
      },
      { 
         "Provider-Non-Facility Price":2,
         "Provider-Facility Price":2,
         "Description":"99214",
         "Facility Price":1,
         "Non-Facility Price":1,
         "Procedure Code":"99214",
         "deleted":false,
         "versionEnabled":true,
         "versionId":"a1I6F00000nM7LxUAK",
         "Name":"f88f1140bdd063cfc2ce8652abb6f581",
         "vLineItemId":"a1H6F000006SvT9UAK"
      }
   ],
   "error":"OK"
}
```