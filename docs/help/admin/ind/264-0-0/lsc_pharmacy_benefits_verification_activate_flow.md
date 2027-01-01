---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742089466995a7c593800f474624aebc341238b1fa586a81329da83a4984a9bb
title: Clone the Flow to Update Care Benefit Verify Request Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6312395700fd52e1857560c6cd38227c1179c898e70f778c6be417fe392c84e6
description: Streamline the process of updating the care benefit verify request status by using a clone of the default Update Verification Request Status to Received Confirmation flow.
products:
  - Life Sciences
release: "264"
---
# Clone the Flow to Update Care Benefit Verify Request Status

Streamline the process of updating the care benefit verify request status by using a clone of the default Update Verification Request Status to Received Confirmation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63357e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63357e68 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63357e68 ">
              <p>Manage Flows</p>
              <p>AND</p>
              <p>Access Patient Support Programs using
                Einstein</p>
              <p>AND</p>
              <p>Context Service User</p>
              <p>AND</p>
              <p>Manage Pharmacy Benefits
                Verification</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter (For
                Life Sciences Cloud) permission set OR Health Cloud Foundation (For Health Cloud)
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Select **Update Verification Request Status to Received Confirmation flow**.
3. Click **Save as New Flow**.
4. Enter a label, API name, and description for the clone.
5. Save your changes, and activate the flow.