---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2a4bcd2819afedd5818d6cae16491267601ca727604430911ba52e99e7d7a9
title: Author and Manage Policy Clauses in Microsoft Word for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_author_manage_policy_clauses_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_author_manage_policy_clauses_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff4065bf32d42f656cff1784688b19e43705b6b224f6433451b08be3695c75d8
description: Draft and manage policies directly in Microsoft Word by creating and editing clauses, or reusing existing ones from your library. The Salesforce Policy Connector ensures that your Word edits are synchronized with your policy records in Salesforce.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Author and Manage Policy Clauses in Microsoft Word for IT Compliance

Draft and manage policies directly in Microsoft Word by creating and editing clauses, or reusing existing ones from your library. The Salesforce Policy Connector ensures that your Word edits are synchronized with your policy records in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d101920e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101920e72 ">To author and manage policy clauses in Microsoft Word:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101920e72 ">
              <p>Compliance Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Microsoft Guided Setup permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

The Salesforce Policy Connector must be installed in your Microsoft Word. See [Configure Microsoft 365 Integration for IT Compliance](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_policy_o365_guided_setup.htm&release=264.0.0&type=5 "Configure the link between Salesforce, Microsoft Azure, and SharePoint to enable policy authoring in Microsoft Word. This guided setup serializes the setup process so you can enable everything sequentially, from credentials to external document storage without any errors.")

To add or edit clauses, the policy and clause records must be in Draft, Review, or Pending Approval status. When you add or update text, Salesforce automatically creates or updates the corresponding Compliance Policy Clause and Compliance Policy Clause Version records.

## Create a Clause

To create a record in Salesforce for new policy text, register the text as a clause.

1. Type the clause content directly into the Word document.
2. Highlight the text you want to register as a clause.
3. In the Salesforce side panel, click **Mark as Clause**.
4. Enter a descriptive **Clause Name** and click **Continue**.
    
    Salesforce creates a Compliance Policy Clause record and a Draft version automatically.

## Insert a Clause from Library

Search and add existing clauses from your company's Clause Library into the policy document in Word.

1. In the Salesforce side panel, click **Clause Library**.
2. Search for the clause you need.
3. Click the expand icon next to the clause name and click **Insert Clause**.

## Update or Remove a Clause

Edit or remove clauses from the document and sync everything to Salesforce.

1. In the side panel, click the **Document** tab to see a list of all clauses in the current document.
2. To edit a clause, click the actions menu next to a clause and select **Edit**.
3. After making changes in the document, click **Save** from the actions menu.
4. To delete a clause from the document, select **Remove** from the actions menu.
5. To synchronize all document changes to Salesforce at once, click **Save All**.