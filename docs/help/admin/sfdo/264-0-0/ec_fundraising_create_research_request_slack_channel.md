---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46fc35f91d05ff76fa1e50fbce108fd48deef0fad88ac899f289698e0191606c
title: Create a Research Request Case Slack Channel Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_research_request_slack_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_research_request_slack_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 146cd7ee03188f8f2852a3f535f22d95c904c628b9d3a15f3546943dc0e4b2df
description: "Modify the Prospect Research: Create Research Request Case flow. When your team creates a research request case, the updated flow creates a Slack channel so that relationship officers and researchers can collaborate on research requests directly in Slack."
products:
  - Education Cloud
release: "264"
---
# Create a Research Request Case Slack Channel Education

Modify the Prospect Research: Create Research Request Case flow. When your team creates a research request case, the updated flow creates a Slack channel so that relationship officers and researchers can collaborate on research requests directly in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d138680e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d138680e92 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138680e92 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access
                  permission set</a></p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start:

- [Enable Salesforce for Slack integrations](https://help.salesforce.com/s/articleView?id=slack.slack_apps_enable.htm&type=5&language=en_US)
- [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)

1. From Setup, find and select **Flows**.
2. Select **Prospect Research: Create Research Request Case**.
3. Click **Save as New Flow**.
4. Modify the **Create Research Request Case** element.
    1. Select the element, and then click the **Research Request Case** component.
    2. In the Properties panel, select **Show Slack Channel**.
        
        When the flow runs, the Create Research Request Case screen shows a **Create a Slack Channel for this Research Request** checkbox. To change the checkbox text, enter a custom label.
5. Save your changes.
6. After the **Create Research Request Case Record** element, add a Decision element.
    
    The Decision element checks whether the `createSlackChannel` variable equals true.
    
    1. Click **Add Element**.
    2. Search for and select **Decision**.
    3. Give the element a label. For example, enter Have Slack Channel to Create?.
    4. For the New Outcome path, enter Yes as the outcome label. Also enter a distinct outcome API name. For example, HasSlackChannelToCreate.
    5. For Condition Requirements to Execute Outcome, set these conditions.
        
        - For Resources, select the **Create Research Request Case** screen, select the **researchRequestCase** screen component, and then select **createSlackChannel**.
        - For Operator, select **Equals**.
        - For Value, select **True**.
7. For the Yes path, add an Action element.
    1. Click **Add Element**.
    2. Search for and select **Create a Salesforce Channel in Slack**.
    3. Give the element a label.
    4. To set the Salesforce Record ID input value, from All Resources, select **Case** from **Create Research Request Case**, and then select **Case Source ID**.
8. Make sure that both the Yes and Default Outcome paths connect to the **Success Message** screen element.
9. If you want to show an error message when the Slack action fails, add a fault path to the element.
    1. From the Slack action element, click **More Actions**, and select **Add Fault Path**.
    2. Click **Add Element**, and then click **Screen**.
    3. Configure screen properties. You can model this element after the existing **Display Error** screen element in the flow.
10. Save and activate the flow.

SEE ALSO

- [Create a Salesforce Channel in Slack Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_create_salesforce_channel.htm&type=5&language=en_US)
- [Philanthropic Research Automation](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_philanthropic_research_automation.htm&release=264.0.0&type=5 "Use flows and Data Processing Engine (DPE) definitions to create and manage philanthropic research records. To customize a flow, clone, make your changes, and then activate the cloned flow.")