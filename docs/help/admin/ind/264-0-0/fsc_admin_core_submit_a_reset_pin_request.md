---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa56afa9af08c7a031da43098394acce966b555164ce1eb2138184cf8a7c7ed0
title: Submit a Reset PIN Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_a_reset_pin_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_a_reset_pin_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da42cc592e8fbf78864c61d09c947c2a84e6c45ddfdc13e92cbc8ba71946dd3
description: ​​Your service reps can capture and submit a PIN reset request through the Reset PIN Omniscript.
products:
  - Financial Services
release: "264"
---
# Submit a Reset PIN Request

​​Your service reps can capture and submit a PIN reset request through the Reset PIN Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78164e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78164e57 ">To submit a PIN reset request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78164e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. On the customer’s Account record page, in Action Launcher, select the action to request a PIN reset.
2. Select the active debit or credit card that you want to reset the PIN for.
3. Verify the card details, including the expiration date and CVV number.
4. Provide the reason for the PIN reset, and select the preferred method for the reset.
5. Review the details of the request, and then submit the request.

A case is created in Salesforce for the submitted PIN reset request.