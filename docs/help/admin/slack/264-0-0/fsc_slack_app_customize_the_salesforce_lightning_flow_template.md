---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4585310d4203b51f6ee7e2213ddfea2aa69ef0e26d1e2d9a3716d455cacce19
title: Customize the Salesforce Lightning Flow Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_customize_the_salesforce_lightning_flow_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_customize_the_salesforce_lightning_flow_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 378f05e97cdbc53cb405f30ebcf2f931ca5d657d1b03954077d4bf5b86120a2c
description: The Create Financial Deal Slack Channel Lightning Flow helps create Slack channels for financial deal records automatically. The flow is installed as a standard flow template. You can clone the template to customize it according to your business processes.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Customize the Salesforce Lightning Flow Template

The Create Financial Deal Slack Channel Lightning Flow helps create Slack channels for financial deal records automatically. The flow is installed as a standard flow template. You can clone the template to customize it according to your business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions that have Financial Services Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13823e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13823e43 ">To open, edit, or create a flow in Flow Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13823e43 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13823e43 ">To run a flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13823e43 ">Run Flows</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the list of templates, select the Create Financial Deal Slack Channel template, and then click **Create**.
4. Configure the Create Slack Channel and Invite Member action elements with Slack workspace details such as Workspace ID and Channel ID.
5. Edit the Create Collaboration Room element, and then replace the TeamKey field value with the Slack workspace ID.
6. Set a default name for the new Slack channels. The flow evaluates the ChannelNameFormat variable to determine the default names for new channels.
    1. Replace the default ChannelPrefix and ChannelNameFormat variable values, if necessary .
7. Customize the flow according to your business requirements, and then save your changes.
8. Activate the flow.

Next, create a quick action to invoke the flow.