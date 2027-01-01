---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d90797da96547ecec5a6b83aeb5daa08c4434ba8fbbaf6e5a588c16dad6e635
title: Clone and Activate the Verify Home Visit Electronically Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_clone_visit_verification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clone_visit_verification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e5a77f0b2065c0e89086c2e953f2c44d196335acd58012fd2f7405bfe02fa4f
description: Automate and streamline the electronic visit verification process by setting up the Verify Home Visit Electronically record-triggered flow. Simply clone the default flow and activate it.
products:
  - Health
release: "264"
---
# Clone and Activate the Verify Home Visit Electronically Flow

Automate and streamline the electronic visit verification process by setting up the Verify Home Visit Electronically record-triggered flow. Simply clone the default flow and activate it.

### Required Editions

When a care resource is in the vicinity of the patient’s home and if their mobile app is active, a notification prompts the care resource to change the visit status to In Progress or Completed accordingly. After the care resource provides a confirmation, the Verify Home Visit Electronically flow is triggered and the automatic electronic verification begins.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167336e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167336e45 ">To clone and active flows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167336e45 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Verify Home Visit Electronically flow.
3. Click **Save As New Flow**.
4. Enter a label, API name, and description for the clone and click **Save**.
5. Review the flow’s elements and attributes. Update the elements only if you need to customize the flow further.
6. Save your changes if necessary and activate your flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If your org uses statuses other than In Progress and Completed to indicate a visit start and end, you must perform a few additional steps. Clone the Verify Home Visit Electronically Flow, customize it with the appropriate status values, and then activate the flow. You must also make the relevant changes in the Field Service Mobile Settings page and the Update Verified Home Visit Details flow.

#### See Also

- [_Salesforce Help_: Manage Electronic Verification of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_verification.htm&type=5&language=en_US)