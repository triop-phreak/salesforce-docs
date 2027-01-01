---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e46bd43f4c84074c91dbd5dcbe5858dcfb4492d350e8e6f1931795154226fbda
title: Create Consumption Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_wallet_create_consumption_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet_create_consumption_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb3674b20d15d49575b2595b47095a8a3e11a2cbe3c6046f25cbfb8e0eeb05b
description: Sends a notification to specified users when consumption for a card meets or exceeds a specified threshold.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Consumption Alert

Sends a notification to specified users when consumption for a card meets or exceeds a specified threshold.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d371239e41">Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d371239e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Alert Trigger Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">
              <p>Required. The type of threshold that triggers the alert. </p>
              <p style="margin-bottom:0;">Valid values are:
                <code>ThresholdPercent</code> or <code>ThresholdUnits</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Alert Trigger Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">Required. The numeric threshold that was crossed, either the percent or the unit
              count, depending on the alert trigger type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Business Environment Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">
              <p>Required. The environment type of the org that triggered the usage.</p>
              <p style="margin-bottom:0;">Valid values are: <code>Production</code> or <code>Sandbox</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Card Definition Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">Required. The developer name for the Digital Wallet consumption card that you're
              raising an alert for. This name is often different from the display name. See Salesforce
              Help: <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm&amp;language=en_US&amp;type=5" target="_blank">Change a Consumption Threshold for a Specific Card</a>
              for information on how to map the card definition developer name to the display
              name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Recipient IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">The list of user IDs for the recipients who are notified. You can pass up to 1000.
              Required when Send Notification is <code>true</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Send Notification</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">Optional. If <code>true</code>, notifies recipients when the alert is created; if
              <code>false</code>, creates the alert without sending notifications. Defaults to
              <code>true</code>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e41 ">Usage Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d371239e44 ">
              <p>Required. The buying model for the contract.</p>
              <p style="margin-bottom:0;">Valid values are: <code>PrePurchased</code>, <code>PayGo</code>,
                <code>PreCommitted</code>, or <code>Unlimited</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Set Output Values

 
| Field | Description |
| --- | --- |
| Is Created | Indicates whether the alert was created (`true`) or not (`false`). |
| Message | The explanation of why the alert wasn't created. When the alert is created, this field is empty. |

## Usage

Use Create Consumption Alert to record a usage alert for a consumption card when consumption meets or exceeds a threshold, and to optionally notify users. Commonly, a Compute Consumption action is followed with a Decision element that checks each card's usage, then calls Create Consumption Alert when a threshold is crossed. Set `Send Notification` to `true` and provide `Recipient IDs` to notify users, or set it to `false` to record the alert without sending notifications. After the action runs, a check `Is Created` to confirm the alert was recorded. Use `Message` to handle or log the reason when it wasn't. `Is Created` is `false` if the threshold specified isn’t exceeded by the provided consumption card. For example, the consumption card’s usage is at 12% but you attempted to trigger a consumption alert at 80%.

#### See Also

- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm)
- [_Salesforce Help_: Manage Consumption Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm&language=en_US)