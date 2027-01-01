---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b516c352c59f0b86402055094e155612e1e891c3970c8af086327ca503e4fce
title: Upload Sites in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_upload_sites_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_upload_sites_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffac14794155e5d93933a33a26051e8ae20c89cd567797b4136405187334286b
description: Upload a CSV file containing customer site information to add multiple sites to an opportunity at once.
products:
  - Energy and Utilities
release: "264"
---
# Upload Sites in Bulk

Upload a CSV file containing customer site information to add multiple sites to an opportunity at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105102e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105102e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105102e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From the Opportunity record, select **Add Sites**.
2. In the **Add Sites** window, select **Upload Sites File**.
3. Click **Upload File**, or drag the file to the upload area.
    
    The maximum file size for upload is 100 MB. Download the [Sample Energy Sites CSV file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/sample_energy_sites_n10.csv) for format reference. This CSV file contains the data of 10 sample sites.
4. Review the **Data Preview** to verify the file content.
    
    Only the first 10 rows appear to improve system performance.
5. In the **Map Columns** step, review the **Auto Mapped Fields**.
    
    The columns are automatically mapped by using the field names. Review the mappings and make any necessary adjustments.
6. Map the **CSV File Column** headers to the corresponding **Salesforce Opportunity Fields**.
    
    If field mappings aren’t found, map at least one CSV column to a Salesforce field.
7. Optionally, select **Initiate industry validation** for the uploaded sites.
    
    The process runs in the background. A notification appears upon completion.
8. Click **Submit**.
    
    The import process starts and runs in the background. A notification appears upon completion.
9. Click **OK**.