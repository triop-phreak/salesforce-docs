---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51e490d7ba316dad5d724cda3d82b23d4c1e84b477ec38149f32fd97b98a7e2
title: Configure Standard Search Field Sets in the Admin Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_configure_field_sets_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_configure_field_sets_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 762b2a7a5905c1d07cc2eaa26535afdbab20e84bba2381b93b1960486470c3a4
description: Define the fields against which sales reps run the standard search and the relevance-based search on the iPad.
products:
  - Life Sciences
release: "264"
---
# Configure Standard Search Field Sets in the Admin Console

Define the fields against which sales reps run the standard search and the relevance-based search on the iPad.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d64167e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64167e39 ">To configure settings in the Admin Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64167e39 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Standard search and relevance-based search are performed on the Account, Healthcare Provider, Contact Point Address, and Provider Account Territory Info objects. To define the specific fields to search for, [create field sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US) for each of these objects.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Account Management tile.
3. In the left navigation pane, select **Account Settings**.
4. Choose whether you want to configure the settings for the org or for a specific profile.
5. Configure the following field sets.
    
    This setting is specifically applicable for Account Search.
    
    - Account Field Set Name
    - Provider Account Territory Info Field Set Name
    - Contact Point Address Field Set Name
    - Healthcare Provider Field Set
6. For Account Field to Display, select the field on the Account object that represents accounts in lists and filters and in success messages after a bulk update.
    
    This setting is specifically applicable for Lists and Filters.
7. Save your changes.

To apply these changes on the iPad, make sure you [generate metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.") for your changes.