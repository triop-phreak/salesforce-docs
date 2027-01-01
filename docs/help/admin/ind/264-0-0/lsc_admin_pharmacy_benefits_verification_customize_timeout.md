---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f207d521f2b72c26ab661f993ad053653640b1d938326fc901f9cf5edf5b22
title: Customize the Request Timeout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_customize_timeout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_customize_timeout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7976076397a71e205219dc2cd7fe2aa706557c03e59026e3d7c34b152e853be8
description: Each electronic verification request gets timed out after three hours of waiting for a response from the last modified date of a care benefit verification request. You can customize the request timeout based on your business needs.
products:
  - Life Sciences
release: "264"
---
# Customize the Request Timeout

Each electronic verification request gets timed out after three hours of waiting for a response from the last modified date of a care benefit verification request. You can customize the request timeout based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237802e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237802e54 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237802e54 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

Create and activate a flow by using the Update Care Benefit Verify Request Status flow template.

.

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Open the flow that you created by using Update Care Benefit Verify Request Status flow template.
3. In the Flow Builder, under the Start element, next to Scheduled Paths, click **Edit**.
4. Under Configure Scheduled Paths, click **Check Timed Out**.
5. Update the offset number and offset options.
6. Click **Save as New Version**, and then click **Activate**.