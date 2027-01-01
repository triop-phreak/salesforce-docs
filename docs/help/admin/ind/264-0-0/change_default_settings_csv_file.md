---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a598831c64694f43d7b103bf28b6b97b0282ccf259cab8fc3060447f345aff0a
title: Make the CSV File Import Option Visible in Existing Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/change_default_settings_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d39af345c937cfc1e10eac5ee6e48d8ca7fb0a6299c040db423b51bdf90f5a5
description: Even after you assign a permission set to users, the CSV File Import tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Make the CSV File Import Option Visible in Existing Orgs

Even after you assign a permission set to users, the `CSV File Import` tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.csv_data_management_permissions_and_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d399e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d399e70 ">To make the CSV File Import option visible:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d399e70 ">Salesforce Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then, under Users, select **Profiles**.
2. Click the desired profile for which you want to make the CSV file import option visible.
3. On the Profiles page, click **Edit**.
4. Under Tab Settings, search for CSV File Import.
5. From the CSV File Import dropdown list, select **Default On**.

After you change settings for the CSV File Import tab, check if the tab is visible in your org.