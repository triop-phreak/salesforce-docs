---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0268d98c56482eeac826eb144052c9177871eb2ad96b693d2a0ac31cd4f01668
title: Send Personalized Marketing Emails from a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_personalize_marketing_emails_flow_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_personalize_marketing_emails_flow_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a59d4e7dd168fc6e0a7b2bc46ac85f960fe24b0ec86b7e1d88edc4c4f64fdde0
description: Add content variables to a marketing email template to capture personalized information, such as the recipient name and date. When building a marketing flow, map the variables to flow resources in a Send Email Message element to provide the personalized information.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Personalized Marketing Emails from a Flow

Add content variables to a marketing email template to capture personalized information, such as the recipient name and date. When building a marketing flow, map the variables to flow resources in a Send Email Message element to provide the personalized information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d155335e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155335e83 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155335e83 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p>View Flows and Create and Edit Flows user permissions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Permissions to all elements in the flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155335e83 ">To create and edit workspace content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155335e83 ">
              <p>Content Author</p>
              <p>OR</p>
              <p>Content Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Content Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your marketing workspace, create an email template.
    1. On the Data Source tab, add content variables that match the data you want to use in the email. You can add individual data variables, such as today's date, or record variables, which gives you access to all fields in a record. Select the object type of the record, which determines which fields are available in the template.
    2. In the template, add a merge field and select **Add content variable**.
    3. Select one of the content variables that you added on the Data Source tab. If you added a record variable, select one of the fields from that record.
    4. Repeat for each content variable that you want to use in the email template.
    5. Save the template.
2. In Flow Builder, create a flow or edit a flow that has a Get Records element or some other method of collecting data.
3. Add a Send Email Message element to the flow.
4. Select the email template that you created.
5. Under Personalize Message, map the flow data that you want to use to each content variable that you defined in the template.
    
    If you use a record variable, set the value to the record ID. Don’t select Entire Resource.

When you test the flow, it generates an email populated with the mapped flow data collected.