---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7a027747df9088fda45956e8e09e1a490bf1be7e5da91e915037a2f8aea7a76
title: Clone and Activate Flows for the Care Coordination for Slack App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_activate_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_activate_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f636007dff7908f8cd36665625a1fa701334135db62b9435e341de4766f4e90
description: The provided flows for the Care Coordination for Slack app aren’t activated by default. Clone and activate the flows for the types of notifications your care coordinators need.
products:
  - Health
release: "264"
---
# Clone and Activate Flows for the Care Coordination for Slack App

The provided flows for the Care Coordination for Slack app aren’t activated by default. Clone and activate the flows for the types of notifications your care coordinators need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177133e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177133e60 ">To configure and enable features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177133e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

Available flows and notification types:

  
| Notification Type | Classification | Flow Name |
| --- | --- | --- |
| Updated Care Plan | Regular | Notify Care Coordinators of Care Plan Updates |
| New Care Determinant | Regular | Notify Care Coordinators of New Care Determinant |
| New Allergy Intolerance | Critical | Send Critical Notifications for New Allergy Intolerance |
| New Health Condition | Critical | Send Critical Notifications for New Health Condition |

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open one of the provided notification flows.
3. Click **Save As** and select **A New Flow**.
4. Enter a label, API name, and description for the cloned flow.
5. Save the cloned flow.
6. Activate your new flow.

Repeat these steps for all the notification flows you need for your organization.