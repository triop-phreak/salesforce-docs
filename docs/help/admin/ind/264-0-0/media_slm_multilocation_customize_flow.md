---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f730a54d28af92cd83155e20c11922a113060db8c81ef4b84f8339221055c7
title: Set Up the Multi-Recipient Product Discovery Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_customize_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_customize_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e10c2970ff77ebd1fd661a09f8f44c6120ea834807b88611749ee9b70b1a301e
description: Set up the Multi-Recipient Product Discovery flow to allow site-specific product selection in quotes.
products:
  - Media
release: "264"
---
# Set Up the Multi-Recipient Product Discovery Flow

Set up the Multi-Recipient Product Discovery flow to allow site-specific product selection in quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85474e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85474e62 ">To open, edit, create, activate or deactivate a flow using all flow types, elements,
              and features available in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85474e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the list of flows, select the **Multi-Recipient: Discover Products** flow.
3. Save the flow as a new version.
    1. Click Save As.
    2. Select the new flow.
    3. Enter MultiRecipient Product Discovery as the Flow Label. Leave the flow API name as is.
4. Configure the location selection component.
    1. In the flow canvas, open the Display Products Screen element.
    2. Select the Select Locations Lightning Web Component.
    3. In the Recipient Type field, enter Site.
    4. Click **Done**.
5. Click **Save**, and then click **Activate**.