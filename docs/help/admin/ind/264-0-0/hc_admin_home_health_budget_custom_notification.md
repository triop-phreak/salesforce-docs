---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f54d41cc314a7907dc418b67df63f058a355b81e514450deb0913cd8aa1b8c52
title: Create a Custom Notification for Home Visit Budgeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_budget_custom_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_custom_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30f985e1434ef9fe7dfa9adbb7e71e3b00c82e74db238a92a0d925373fbca5a9
description: Create a custom notification for sending in-app notifications to care coordinators about the status of budget document generation. When a care coordinator sends the budget information to a patient for approval, the Send Home Visit Budget Document flow creates the budget document and uses this custom notification to send a status notification. If the budget document creation fails, the flow sends a failure notification and care coordinators can retry the document generation process.
products:
  - Health
release: "264"
---
# Create a Custom Notification for Home Visit Budgeting

Create a custom notification for sending in-app notifications to care coordinators about the status of budget document generation. When a care coordinator sends the budget information to a patient for approval, the Send Home Visit Budget Document flow creates the budget document and uses this custom notification to send a status notification. If the budget document creation fails, the flow sends a failure notification and care coordinators can retry the document generation process.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33422e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33422e62 ">To create a custom notification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33422e62 ">
              <p style="margin-bottom:0;">Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Notifications, and select **Custom Notifications**.
2. Click **New**.
3. Enter Home Health Budget as the name, and HomeHealthBudget as the API name of the custom notification.
4. Select **Desktop** as the notification channel, and then save your changes.

The custom notification is ready for use. Next, clone and activate the Send Home Visit Budget Document flow to automate the budget document approval.

#### See Also

- [_Salesforce Help_: Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Clone and Activate the Send Home Visit Budget Document Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_send_budget_flow.htm&type=5&language=en_US)