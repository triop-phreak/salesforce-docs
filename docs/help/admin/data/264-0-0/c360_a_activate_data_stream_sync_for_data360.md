---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11699fcbbcebdb42fcad7346814ee82c9acdeaafc8398c87f6c57c59329801fe
title: Activate Data Stream Sync for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activate_data_stream_sync_for_data360.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activate_data_stream_sync_for_data360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8721557c14895e439b50f6839b13863d170449d222cba642dac425c6984c0a03
description: After Simple Start adds your Salesforce CRM metadata to Data 360, you can activate the data stream to ingest data. Simple Start ingests streams in an inactive state to prevent immediate credit consumption.
products:
  - Data 360
release: "264"
---
# Activate Data Stream Sync for Data 360

After Simple Start adds your Salesforce CRM metadata to Data 360, you can activate the data stream to ingest data. Simple Start ingests streams in an inactive state to prevent immediate credit consumption.

### Required Editions

Before you begin make sure:

- Your org is Data 360 provisioned after June 2026.
- Simple Start is turned on for your home org connection.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d254227e81">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254227e81 ">To activate the data stream for Simple Start:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254227e81 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Data Cloud Setup in the Quick Find box, and then select **Data Cloud Setup**.
2. Click **Data Streams**.
3. Find the data stream that you want to activate.
4. Select the checkbox next to one or more inactive data streams.
5. Click **Activate**.

Data 360 changes the data stream's status to Active. Data 360 begins ingesting data from the source object. This data flows into the standard data lake object and uses the pre-defined mappings to populate the corresponding data model object. You can use this data in segments, analytics, and other processes.