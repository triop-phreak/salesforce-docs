---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae386fdf96d98b9af63cbc2f48a4ef69b2bb997dcb54dec8afb3fe1e99f61a58
title: Edit Data Lake Objects to Configure Financial Services Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_edit_data_lake_object_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_edit_data_lake_object_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e81f50b80b7c52bdb0a64c4e71af7c63c6493366bbbdb04c64725240251b8e
description: Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.
products:
  - Financial Services
release: "264"
---
# Edit Data Lake Objects to Configure Financial Services Cloud Data Kit

Edit data lake objects (DLOs) that store transformed data and then map them to data model objects (DMOs). A data lake object is a container for the data brought into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48860e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48860e75 ">To set up <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48860e75 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click the **Data Lake Objects** tab.
2. Click **New**, click **Choose From Data Kits**, and click **Next**.
3. Select a data space.
4. In the Name column, select a data lake object and click **Next**.
5. In the Data Lake Object Name and API Name fields, remove the word copy. The name and API name must match the table.
6. In Category, select **Profile**.
7. Click **Save**.
8. Repeat these steps for the remaining data lake objects.

  
| Data Lake Object Name | Data Lake Object API Name | Category |
| --- | --- | --- |
| Account B2B DLO | Account\_B2B\_DLO | Other |
| Account B2C DLO | Account\_B2C\_DLO | Other |
| Contact B2B DLO | Contact\_B2B\_DLO | Other |