---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9bbed50cbc62fe0d1a3c74d6df9c5fb7a28799991c360946f62807b6ebe2d10
title: Edit a Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_a_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25f5ce328ed1facd3e9282351e977fb062a164642a97fbb6534276001114c0ca
description: Edit a data stream in Data 360 for the Amazon Simple Storage Service (Amazon S3), Google Cloud Storage (GCS), Azure, Marketing Cloud Engagement, and Secure File Transfer Protocol (SFTP) connectors. Changing the name of a data stream doesn’t change the name of the data lake object (DLO) that the data stream uses.
products:
  - Data 360
release: "264"
---
# Edit a Data Stream

Edit a data stream in Data 360 for the Amazon Simple Storage Service (Amazon S3), Google Cloud Storage (GCS), Azure, Marketing Cloud Engagement, and Secure File Transfer Protocol (SFTP) connectors. Changing the name of a data stream doesn’t change the name of the data lake object (DLO) that the data stream uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d128540e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128540e66 ">To edit a data stream </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128540e66 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the Data Streams tab.
2. Next to the data stream that you want to edit, from the dropdown, select **Edit Data Stream**.
3. Make your changes and click **Save**.

#### See Also

- [_Salesforce Help_: Data Stream Settings](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&release=264.0.0&type=5 "With data streams, you can schedule or run jobs to ingest data from a source system. These jobs pull data from the source system into the connected data stream. The method and frequency options for data ingestion depends on the type of connector. Use the data stream settings to create or change the execution parameters of a data stream.")
- [_Salesforce Help_: Using an Existing Data Lake Object to Create a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_guardrails_existing_data_lake_object.htm&release=264.0.0&type=5 "You can use an existing data lake object (DLO) when creating an S3, Google Cloud Storage, or SFTP data stream. The data stream that initially created the DLO defines the characteristics, such as the primary key, event date time, and record modified field. You can convey how the new data stream’s fields conform to the existing DLO fields.")