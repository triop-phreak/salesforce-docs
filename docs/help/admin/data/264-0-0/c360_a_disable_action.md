---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 504a0e801532e742af27bc63c2c1b8f2b39668c2d97f4cbe89aa53977b6a3abf
title: Disable Source Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f54ca9aac89d1a27fe2c4ecd3fcc16d39728e82fbe0450fdec1152d5d1c86ac6
description: After your schema is created you can disable source fields as needed.
products:
  - Data 360
release: "264"
---
# Disable Source Fields

After your schema is created you can disable source fields as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d147619e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147619e56 ">To disable source fields</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147619e56 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

- Disabled fields can’t be re-enabled.
- Fields used as part of the Primary Key, Event Date Time, or Record Modified fields can’t be disabled. Additionally, system-generated fields like Data Source, Data Source Object, and Internal Organization can’t be disabled.

To disable a field:

1. Go to the Data Streams tab and select a data stream.
2. View or search the fields associated with the data stream in the table.
    
    ![Disable data stream fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/data_streams_disable_fields.png)
3. Click the dropdown arrow for the field.
4. Click **Disable Field**.
5. When prompted, click **Disable**.

The field is disabled. Data that was previously ingested for this field remains, however, no new data is populated.