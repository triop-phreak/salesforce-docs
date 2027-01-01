---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7407ec5163675de13929be802e5ccd970956283859e3f20e38fb58e8bf418c3d
title: Create a Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_a_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_a_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1222243b07e0e7ae4ab0d47412486f2f0da239d3e0d251bf4ee31e29bdf233c0
description: Transfer data from the Consumer Goods Processing Service to Data 360 by configuring a data stream.
products:
  - Consumer Goods
release: "264"
---
# Create a Data Stream

Transfer data from the Consumer Goods Processing Service to Data 360 by configuring a data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25453e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e74 ">To create a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25453e74 ">Data 360 Architect</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Cloud**.
2. In Data 360, go to the Data Streams tab and click **New**.
3. Select **TPM Data Connector** as the data source and click **Next**.
4. Select one or more Salesforce objects that you want to include in the data stream and click **Next**.
5. To connect Promotion writeback data to Data 360, select promotionmeasures\_<salesforce\_organization\_id> or accountplanmeasures\_<Salesforce\_org\_id> from the available objects and click **Next**.
6. Review the objects and fields to include in the data stream and deselect the fields not required.
7. Select **rowid** as the Primary Key.
    
    This primary key uniquely identifies each record in the DLO.
8. Select **lastmodified** as the Record Modified Field.
    
    The **lastmodified** value determines record freshness. During an incremental update, a record with the same **rowid** updates only if its **lastmodified** timestamp is later than the existing record's timestamp.
9. Select **sfdcorganizationid** as the Organization Unit Identifier and click **Next**.
    
    This field indicates the Salesforce Organization ID of the source org from which the data originates.
10. To sync only measures modified after the last data sync, select **Incremental** as the Refresh Mode.
11. Set the frequency of data refresh.
    
    When you trigger or schedule the TPM writeback data export to Data 360, the data is staged in an AWS S3 bucket. The Data 360 connector scans the bucket for new records. The setting determines how often Data 360 scans the S3 bucket to detect and process new records.
12. Click **Deploy**.