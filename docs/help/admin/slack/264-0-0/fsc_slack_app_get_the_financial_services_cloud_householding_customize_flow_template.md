---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 228ee291e5d4d277af3fa51c4ba80029bf234716401dd6ceca2073e1d7b2f2db
title: Customize the Salesforce Lightning Flow Template for Householding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_get_the_financial_services_cloud_householding_customize_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_get_the_financial_services_cloud_householding_customize_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cc12239e42ea1df5d71392c6dd7947fd972c08bcb9d835646858829be4bb7f5
description: The Create Slack Channel for Account flow lets you create Slack channels from household account records in Salesforce. The flow is installed as a standard flow template. You can clone the template to customize it according to your business process.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Customize the Salesforce Lightning Flow Template for Householding

The Create Slack Channel for Account flow lets you create Slack channels from household account records in Salesforce. The flow is installed as a standard flow template. You can clone the template to customize it according to your business process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5455e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5455e43 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5455e43 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5455e43 ">To run a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5455e43 ">Run Flows</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow** click **All + Templates**.
3. In the list of templates, select the **Create Slack Channel for Account** template, and then click **Create**.
    
    ![New flow create slack channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/fsc_slack_flow_template.png)
4. Configure the Create Slack Channel and Invite Member action elements with Slack workspace details such as Workspace ID and Channel ID.
5. Edit the Create Collaboration Room element, and then replace the TeamKey field value with the Slack workspace ID.
6. Customize the flow according to your business requirements, and then save your changes.
7. Activate the flow.