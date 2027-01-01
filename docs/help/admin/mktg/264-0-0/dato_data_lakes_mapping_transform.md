---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0093d04ce5254c1494ed9e2ff02054628ce7cdbda4fea07a9d6cc5f0bf2285d4
title: Apply a Header Transformer to a Granular Data Center Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_mapping_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7be065f6a84134b9bf287fb252677864377153b15a6803c19b9bdee5aa7c5ec1
description: A header transformer customizes the header structure when headers aren’t available. If you leave the table as is, the first row values appear as the column headers.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply a Header Transformer to a Granular Data Center Table

A header transformer customizes the header structure when headers aren’t available. If you leave the table as is, the first row values appear as the column headers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8369e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8369e38 ">To apply a header transformer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8369e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Granular Data Center**, and then **Granular Data Center Data Streams**.
2. Create a Granular Data Center data stream, or edit an existing one.
    
    ![data\_lakes\_advanced](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lakes_mapping_advanced.png)
3. At the bottom of the **Granular Data Center** page, click **Mapping** (1).
4. On the left-hand side of the page, go to **Settings**, and then select the **Advanced** tab (2).
5. Select **Headers** (3).
6. If your file doesn’t have headers, and you don’t want the platform to choose the first row automatically in the mapping process, select **File has no headers**.
7. Click **Done**.