---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89916f123b83ad19d4b56c8a1fa2e098d0217cb7436f70e769330f1fb3870511
title: What permissions do I need to import records?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_general_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_general_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb4e6a1bb79ab8d6a118ad58011fdf832fb9906eed1b04b36e70a26fcadab7b3
description: You need different permissions to import records with Data Loader and Data Import Wizard.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What permissions do I need to import records?

You need different permissions to import records with Data Loader and Data Import Wizard.

## Data Loader

Importing records with Data Loader requires these permissions.

- “Read,” “Create,” “Edit,” and “Delete” on the objects
- “API Enabled”
- “Bulk API Hard Delete” (only if you configure Data Loader to use Bulk API to hard-delete records)

## Data Import Wizard

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144875e54">Import Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144875e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To import accounts and contacts that you own via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p style="margin-bottom:0;">Import Personal Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To import accounts and contacts owned by others via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To import leads via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">Import Leads</td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To import custom object data via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p>Import Custom Objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create on the custom object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To import solutions via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">Import Solutions</td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add or update campaign members via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Read on contacts OR Import Leads</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on
                campaigns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add contacts that you own to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on
                contacts</p>
              <p>AND</p>
              <p>Edit on accounts and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To create contacts that you own and add them to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on
                contacts</p>
              <p>AND</p>
              <p>Edit on accounts and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add contacts owned by others to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on
                contacts</p>
              <p>AND</p>
              <p>Edit on accounts, contacts, and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify
                All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To create contacts owned by others and add them to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on
                contacts</p>
              <p>AND</p>
              <p>Edit on accounts, contacts, and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify
                All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add existing leads to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Leads</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To create leads and add them to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in your user
                information</p>
              <p>AND</p>
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Leads</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add person accounts that you own to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To create person accounts that you own via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To add person accounts owned by others to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts and contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify
                All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e54 ">To create person accounts owned by others via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144875e57 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts and contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify
                All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce has replaced the individual import wizards for accounts, contacts, and other objects with the Data Import Wizard. Individual import wizards open in small windows, while the Data Import Wizard opens in a full browser with dataimporter.app at the end of the URL. From Setup, enter Data Import Wizard in the Quick Find box, then select **Data Import Wizard**. The options you see depend on your permissions.