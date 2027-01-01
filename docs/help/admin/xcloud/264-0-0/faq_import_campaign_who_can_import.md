---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ade0c0ce78d53102ba5d8b04ae18be1a3afe62642d65d73af9ac1d90dcc2a0ef
title: Who can import campaign members?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_campaign_who_can_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_campaign_who_can_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f06f57d218d98f5231c2ef174cb9da1965d6c56b6f0ba629f693b6d4c0791b1
description: Only users with the required permissions can import campaign members with the Data Import Wizard.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Who can import campaign members?

Only users with the required permissions can import campaign members with the Data Import Wizard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81015e39">Import Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81015e42">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add or update campaign members via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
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
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add contacts that you own to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To create contacts that you own and add them to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add contacts owned by others to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts, contacts, and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To create contacts owned by others and add them to a campaign via the Data
              Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Read on contacts</p>
              <p>AND</p>
              <p>Edit on accounts, contacts, and campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add existing leads to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Leads</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To create leads and add them to a campaign via the Data Import Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
              <p>AND</p>
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Leads</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add person accounts that you own to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Import Personal
                Contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Import Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e39 ">To add person accounts owned by others to a campaign via the Data Import
              Wizard:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81015e42 ">
              <p>Create on accounts</p>
              <p>AND</p>
              <p>Edit on accounts and
                contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>