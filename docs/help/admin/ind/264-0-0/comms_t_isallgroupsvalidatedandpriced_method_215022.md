---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 930f1c97427e6f9d0954f5f83b4520ef11ffc572696b4ef9501e380d83251093
title: isAllGroupsValidatedAndPriced Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_isallgroupsvalidatedandpriced_method_215022.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_isallgroupsvalidatedandpriced_method_215022.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a142f97531ef39022ca145281557f1bc38d23ed452f03135429f7ed511e8546e
description: Checks if all groups are validated and priced successfully. This runs validate VIP.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# isAllGroupsValidatedAndPriced Method

Checks if all groups are validated and priced successfully. This runs validate VIP.

## Class

## Input Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230701e44">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230701e50">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230701e56">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e44 ">
              <p style="margin-bottom:0;">contextId</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e50 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e56 ">
              <p style="margin-bottom:0;">Parent cart ID (Master or Enterprise quote or order
                ID)</p>
            </td>

          </tr>
        </tbody>
      </table>

## Output Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230701e106">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230701e112">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e106 ">
              <p style="margin-bottom:0;">isAllGroupsValidatedAndPriced</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e112 ">
              <p style="margin-bottom:0;">Boolean value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e106 ">
              <p style="margin-bottom:0;">message</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230701e112 ">
              <p style="margin-bottom:0;">In case of any error.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Input Data

```
{"contextId":"0063t00000tPCmM"}
```

## Example Output Data

```
{"isAllGroupsValidatedAndPriced": true}
```