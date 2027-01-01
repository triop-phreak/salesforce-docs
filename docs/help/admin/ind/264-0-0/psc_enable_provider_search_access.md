---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b7a4208f9596a3c92af95c7ce69e756f2a7f72b494de54e2766600857412194
title: Enable Provider Search Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_enable_provider_search_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_enable_provider_search_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ffecd6ba1c633231995c612a2eaa67ae9256ea790f3ac6af3698b0b2b27d6d5
description: Make provider search available to caseworkers from the Benefit Assignment Related List, or add provider search to a Lightning page.
products:
  - Public Sector
release: "264"
---
# Enable Provider Search Access

Make provider search available to caseworkers from the Benefit Assignment Related List, or add provider search to a Lightning page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21151e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">To edit profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">To add Criteria-Based Search and Filter to a page in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21151e63 ">Customize Application AND Criteria-Based Search and Filter</td>

          </tr>
        </tbody>
      </table>

## Configure the Search Experience Available from the Benefit Assignment Related List

The default provider search configuration custom setting determines the search experience that’s available when a user clicks Search Providers on the Benefit Assignment related list. Update the custom setting to use a search criteria configuration that defines the search experience for users.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Default Provider Search Configuration , click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. For Search Configuration, enter the API name of the search criteria configuration that you want to use as the default configuration.
    
    To use Benefit Provider Search as the default search criteria configuration, enter Benefit\_Provider\_Search. For Provider Search with Create Referral Action, enter Provider\_Search\_with\_Create\_Referral\_Action.
5. Save your changes.

## Enable the Search Providers Action for Caseworkers

To make the Search Providers action on the Benefit Assignment related list available to caseworkers, grant them access to the default provider search configuration custom setting through their user profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note When configuring profiles, some admins prefer to work in the enhanced profile user interface while others prefer the original profile user interface. You can switch between the two in Setup, on the User Management Settings page. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the name of the profile that you want to edit.
3. Click **Custom Settings Definitions**, and then click **Edit**.
4. Add **Default Provider Search Configuration** to the Enabled Custom Setting Definitions list.
5. Save your changes.

## Add Provider Search to a Lightning Page

Give caseworkers access to provider search by adding the Criteria-Based Search and Filter component to a Lightning page and specifying that it shows the provider search configuration. Here's how to add it to the home page of the Public Sector Benefit Management app.

1. On the home page of the Public Sector: Benefit Management app, click ![The Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
2. From the list of standard components, drag **Criteria-Based Search and Filter** onto the page canvas.
3. In the Properties pane, for Search Configurations, click **Select...**.
4. Add the desired provider search configuration to the Selected list. For example, add **Benefit Provider Search**.
5. Click **OK**, and then save your changes and activate the page.