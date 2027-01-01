---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a027c7bc289d9ff4556ba0c130334782ae732abb8dde50cdd18657db533086ae
title: Add Custom Fields to the Request for Proposal User Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_expose_custom_fields_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_expose_custom_fields_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f74fd8c29211a274cabcb5182cddbbcb7f496c1f38e93909d9e28eb69bee8bc
description: Add your custom fields to the record action and page layout. Users can then select them during extraction and see the extracted values on the Request for Proposal (RFP) record.
products:
  - Media
release: "264"
---
# Add Custom Fields to the Request for Proposal User Interface

Add your custom fields to the record action and page layout. Users can then select them during extraction and see the extracted values on the Request for Proposal (RFP) record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud — Growth and Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110593e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110593e60 ">To add custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110593e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Create the custom fields on the Request for Proposal Summary Version object and add them to the active AI prompt.

1. From Setup, go to **Object Manager** and select the **Request for Proposal Summary Version** object.
2. Go to **Buttons, Links, and Actions**.
3. Create an action with the action type **Update a Record**.
4. In the layout editor, drag your new custom fields, for example Target Audience, to the action layout.
5. In the Lightning App Builder, open the RFP record page and confirm that the RFP Summary tab uses the updated action and layout.

Your users can now select the custom fields when they extract data with AI, and the extracted values appear in the RFP Summary tab.