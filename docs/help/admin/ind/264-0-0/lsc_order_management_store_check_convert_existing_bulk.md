---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fab353093938cef2186aa2261406e47e9c83147c0a047132551bce5b7314b31f
title: Convert Existing Product Image to Base64 String in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_convert_existing_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_convert_existing_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66fe7827fddc8765ac34997fb6c08a79782868120e4917b80401d132dbaf942b
description: For records that already have Display URL populated, create an autolaunched flow using the Convert Product Image to Base64 flow logic, then pass productId and Display URL from a batch job to the flow, which forwards them to the Convert Image to Base64 invocable action.
products:
  - Life Sciences
release: "264"
---
# Convert Existing Product Image to Base64 String in Bulk

For records that already have Display URL populated, create an autolaunched flow using the Convert Product Image to Base64 flow logic, then pass productId and Display URL from a batch job to the flow, which forwards them to the Convert Image to Base64 invocable action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90338e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90338e66 ">To convert existing product images to Base64 string in
              bulk:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90338e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Building the batch job that supplies these values is a developer task and isn't covered in this topic.

1. From Setup, use the Quick Find box to find and select **Flows**.
2. Create an autolaunched flow using the same logic as the Convert Product Image to Base64 flow.
3. Enter a name for the flow.
4. Add `productId` and `DisplayUrl` as input variables on the flow, and map them to the corresponding inputs on the Convert Image to Base64 invocable action.
5. Save your changes.
6. Activate the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Errors are logged as warnings without throwing exceptions, so batch processing continues even if individual records fail.