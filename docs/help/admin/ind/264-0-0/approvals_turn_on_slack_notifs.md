---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bef8560b6efc948f10d8722c5c7f724f3f80ed224fe0baaf885ee31a8632b33d
title: Turn On Slack Notifications for Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_turn_on_slack_notifs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_turn_on_slack_notifs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f076a636f783a223208beb273e2a4f661dd3f1fc765ebc55a4dc278ac12cb88
description: Connect Salesforce to your Slack workspace so that users can receive and act on approval requests in Slack.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Slack Notifications for Approvals

Connect Salesforce to your Slack workspace so that users can receive and act on approval requests in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals or Flow Approval Processes is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70665e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70665e72 ">To connect Salesforce and Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70665e72 ">Connect Salesforce with Slack</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70665e72 ">To manage approval settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70665e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, [connect a Salesforce org to your Slack workspace](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).

1. From Setup, find and select **Approval Settings**.
2. Turn on Notify Reviewers on Slack.
3. Turn on Notify Submitters on Slack.

#### See Also

- [Considerations for Approvals in Slack](https://help.salesforce.com/s/articleView?id=ind.approvals_slack_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with approvals in Slack.")