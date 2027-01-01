---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4215619e71d06e1167d81395e803e0ab0bc79b13e18a6924e84bf3de037c102e
title: HealthFeeScheduleDataService:getBaseFees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_healthfeescheduledataservice__getbasefees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_healthfeescheduledataservice__getbasefees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7943b5aa9719200792d21410b684bfc4b985664dcf8ead6303181508adffbe
description: Use this service to retrieve the currently active base fee schedule data—Description, Facility Price, and Non-Facility Price, and so forth—based on the date specified.
products:
  - Insurance
release: "264"
---
# HealthFeeScheduleDataService:getBaseFees

Use this service to retrieve the currently active base fee schedule data—Description, Facility Price, and Non-Facility Price, and so forth—based on the date specified.

Class: `HealthFeeScheduleDataService`

Method: `getBaseFees`

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important This service is retired from Vlocity Health and Insurance Spring '22 release and onward.

## How It Works

1. Service uses the `feeSchedId` to determine the currently active version of the `FeeSchedule__c` for a given date. If more than one version satisfies the given date, data from the most recent version is returned.
2. Service uses the `executionDateTime`t option as the given date. If `executionDateTime` has no value, service uses the current date.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402287e92">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d402287e98">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e92 ">
              <p style="margin-bottom:0;">
                <code>feeSchedId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e98 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the fee schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e92 ">
              <p style="margin-bottom:0;">
                <code>executionDateTime</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e98 ">
              <p>Optional.</p>
              <p>Date specified determines which enabled
                version of the schedule is selected.</p>
              <p style="margin-bottom:0;">Format:
                <code>DD/MM/YYYY</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e92 ">
              <p style="margin-bottom:0;">
                <code>retrieveOptions</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d402287e98 ">
              <p>Optional.</p>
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

This following JSON example shows the inputs the service uses:

```
{ 
   "feeSchedId":"a444P000001H44GQAS",
   "executionDateTime":11/25/2019,
   "retrieveOptions":{ 
      "offset":"99215"
   }
}
```

## Output JSON

The service returns an output JSON of base fee schedule data, based on the `feeSchedId` and options provided:

```
{ 
   "baseFees":[ 
      { 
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