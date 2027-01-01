---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5757f9123895128eb631a5f51cad7aef2ba800a504c31347a0b587a9e01ec79d
title: Clone and Activate the Create Home Visit Dependency Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_dependent_visit_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_dependent_visit_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10387e48e3678329bb4da4354e44916ba987d8af42e1d563c59d3ba67e045d91
description: Optimize the scheduling process for dependent home visits by setting up the Create Home Visit Dependency flow. Simply clone the default flow and activate it.
products:
  - Health
release: "264"
---
# Clone and Activate the Create Home Visit Dependency Flow

Optimize the scheduling process for dependent home visits by setting up the Create Home Visit Dependency flow. Simply clone the default flow and activate it.

### Required Editions

When your schedulers create two dependent visits or update the related visit information, the flow automatically creates an appointment dependency record, which links the visits and sets their dependency to Same Start. Home Health uses this linking to identify and assign care resources who meet the requirements of the two visits so that both visits occur at the same time. This automation helps your schedulers to avoid any manual errors, save time, and focus on patient care continuity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201530e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201530e66 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201530e66 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Create Home Visit Dependency flow.
3. Click **Save As New Flow**.
4. Enter a label, API name, and description for the clone, and then click **Save**.
5. Review the flow’s elements and attributes. Update the elements only if you need to customize the flow further.
6. Save your changes if necessary and activate your flow.

The flow is ready for use and automatically creates the appointment dependency record when dependent visits are scheduled.