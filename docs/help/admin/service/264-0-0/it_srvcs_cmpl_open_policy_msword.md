---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 059b1b3f5744cb1e34ba40570a9df6880f8849a533729342dbe0dd50d7a08c07
title: View Policy Documents in Microsoft Word for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_open_policy_msword.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_open_policy_msword.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 308327288c81a1f3dc83d1ab8e8be9f8cc8f3800ed68260328309ca0aba20f73
description: Open your policy records in Microsoft Word to draft and refine content using familiar word-processing tools. The Salesforce Policy Connector ensures you are editing the latest version and synchronizes your changes back to Salesforce.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# View Policy Documents in Microsoft Word for IT Compliance

Open your policy records in Microsoft Word to draft and refine content using familiar word-processing tools. The Salesforce Policy Connector ensures you are editing the latest version and synchronizes your changes back to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d53800e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53800e74 ">To open a Policy in Microsoft Word:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53800e74 ">
              <p>Compliance Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">IT Compliance AI Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53800e74 ">To access Smart Policy Authoring tools:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53800e74 ">IT Compliance AI Admin permission set</td>

          </tr>
        </tbody>
      </table>

The Salesforce Policy Connector must be installed in Microsoft Word. See [Configure Microsoft 365 Integration for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_policy_o365_guided_setup.htm&release=264.0.0&type=5 "Configure the link between Salesforce, Microsoft Azure, and SharePoint to enable policy authoring in Microsoft Word. This guided setup serializes the setup process so you can enable everything sequentially, from credentials to external document storage without any errors.").

To edit a policy or clause version in Word, the record must be in Draft, Review, or Pending Approval status. Published, Active, or Retired records are read-only.

1. From the App Launcher, find and select **IT Compliance**, and then select **Compliance Policy Versions**.
2. Open the Compliance Policy version you want to edit in Microsoft Word.
3. Click **Open Document in M365** from a Compliance Policy record to open the policy in Microsoft Word.
4. Alternatively, open a policy using Smart Policy Authoring tools.
    1. From a Compliance Policy record, click **Smart Policy Authoring**.
    2. Select **Collaborate on Microsoft 365**.
    3. Select the policy version you want to open.
    4. Click **Got It**.
        
        The policy will open in Microsoft Word in a new tab.
5. In the Microsoft Word window, click the **More Options** tab and select **Salesforce Policy Connector for Microsoft Word**.
    
    The Salesforce add-in will load in the side panel.
6. Review the following document metadata.
    
    - Confirm you're editing the correct policy and policy version.
    - Confirm that the Policy is in the correct status to be editable.
    - View the timestamp of the last successful sync with Salesforce.
7. To pull the latest updates from Salesforce into your Word document, click **Refresh**.