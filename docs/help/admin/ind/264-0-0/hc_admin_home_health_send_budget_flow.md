---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4907aa9adf5bb021cdfdb5b940a3a1cf3cdc6f0176dd6f93d449f38786a33d6c
title: Clone and Activate the Send Home Visit Budget Document Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_send_budget_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_send_budget_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4496cc75ec3dc31a9b612951cdd506620f5ef188149d475f146aed215975e6d
description: Automate budget document approval and improve care coordination by setting up the Send Home Visit Budget Document flow. The flow sends the budget document to patients and sends in-app notifications about the budget document status to care coordinators. Clone the latest version of the flow and activate it.
products:
  - Health
release: "264"
---
# Clone and Activate the Send Home Visit Budget Document Flow

Automate budget document approval and improve care coordination by setting up the Send Home Visit Budget Document flow. The flow sends the budget document to patients and sends in-app notifications about the budget document status to care coordinators. Clone the latest version of the flow and activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118535e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118535e62 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118535e62 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the Send Home Visit Budget Document flow.
3. Click **Save As**.
4. Enter a label, API name, and description for the cloned version, and then save your changes.
5. Review the flow’s elements and attributes. Update the elements only if you need to customize the flow further.
6. Save your changes and activate your flow.

The flow is now ready to send budget documents to patients and in-app notifications to care coordinators.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)