---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f69b1d6ed9f96abec6e119d4b8f10da6e88d87bff8feba83ddee5d4c231e184
title: Create a Custody Chain Entry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_custody_chain_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_chain_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03dfcfc4ae11246757f391224ea0360716dfec2b4b20c133877446634e88520f
description: Create a custody chain entry to track the possession of a custody item.
products:
  - Public Sector
release: "264"
---
# Create a Custody Chain Entry

Create a custody chain entry to track the possession of a custody item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104057e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104057e60 ">To create custody chain entries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104057e60 ">Evidence Management</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Custody Chain Entries**.
2. Click **New**.
3. Specify these details.
    1. For Custodian, select **Account**, **Contact**, or **User**. Then, search for and select a record.
    2. Search for and select a custody item.
    3. Optionally, search for and select a reference record.
    4. Select a status. For example, select **New**.
    5. To track the duration of custody, enter start and end dates.
    6. Optionally, select a status category. For example, select **New**.
    7. For Item Custody Site, select **Address** or **Location**. Then, search for and select a record.
    8. Select an item verification type.
    9. Optionally, enter a description.
4. Save your work.