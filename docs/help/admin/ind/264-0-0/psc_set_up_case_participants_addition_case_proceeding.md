---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71ed87a36be9d6cef79c7a599836c1f1931a9c46d624bce3278b1611708770d9
title: Set Up the Add Case Proceeding Participants Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_case_participants_addition_case_proceeding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_case_participants_addition_case_proceeding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77c536628958ee71b744206ebfebf44083fe637aa58837ae90afe41bd1ffaf61
description: Configure a quick action that caseworkers can use to easily find and select case participants, specify their role, and add them to a case proceeding. The quick action uses the Add Participants Omniscript to find existing case participants in your org.
products:
  - Public Sector
release: "264"
---
# Set Up the Add Case Proceeding Participants Quick Action

Configure a quick action that caseworkers can use to easily find and select case participants, specify their role, and add them to a case proceeding. The quick action uses the Add Participants Omniscript to find existing case participants in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34858e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">To access case proceedings objects and features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">Case Proceedings</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">To customize Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">To create custom buttons or links and add them to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34858e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Case Proceeding**.
2. Click **Button, Links, and Actions**, and then click **New Button or Link**.
3. Specify these details.
    1. For Label, enter **Add Participants** and then press Tab to automatically populate the API Name.
    2. If desired, enter a description.
    3. For Display Type, select **Detail Page Button**.
    4. For Content Source, select **URL**.
    5. For Behavior, select **Display in new window**.
    6. In the field formula box, enter the URL for the Add Participants (Version 2) Omniscript followed by an ampersand and the contextId for the target object, Case Proceeding.
        
        To get your URL, in Omnistudio, go to the Add Participants Omniscript and, in the highlights panel, select **How To Launch**. Look for the Lightning URL. The formula looks something like this: `[Lightning-URL]&c__ContextId={!CaseProceeding.Id}`.
4. Save your changes.
5. To add the button to the case proceeding record page, select **Page Layouts**, and then select **Case Proceeding Layout**.
6. In the palette, select **Buttons**, and then drag **Add Participants** to Custom Buttons in the Case Proceeding Detail section.
7. Save your changes.