---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99fa1ecfb5fcaf3281ed339ed9ad0766a243f1e0c9f0cf8aa4f44bfec590f1de
title: Upload Emissions Factors Datasets into Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_load_new_dataset_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_load_new_dataset_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b8c66b57633b83dcd17801d1790dafaf0959596116abd152f5a00af3afd7ac3
description: Net Zero Cloud supports emissions factors that are either free and provided out of the box (OOTB) by Salesforce, or emissions factors available for purchase from providers on the Net Zero Marketplace. For purchased emissions factors, the loading steps are the same after you pay the invoice.
products:
  - Net Zero
release: "264"
---
# Upload Emissions Factors Datasets into Net Zero Cloud

Net Zero Cloud supports emissions factors that are either free and provided out of the box (OOTB) by Salesforce, or emissions factors available for purchase from providers on the Net Zero Marketplace. For purchased emissions factors, the loading steps are the same after you pay the invoice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1681e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1681e77 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1681e77 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1681e77 ">To upload emissions factors datasets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1681e77 ">Manage Load Reference Data</td>

          </tr>
        </tbody>
      </table>

Before you upload the reference datasets, make sure that Manage Carbon Accounting is enabled. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").

1. From Setup, in the Quick Find box, enter Load Reference Data, and then select **Load Reference Data**.
2. Click **Get Emissions Factors**.
3. In Net Zero Marketplace, browse for and select the emissions factor dataset that you want to use. Enter keywords in the navigation search box to filter by country, region, provider, and more.
    
    The free datasets have the phrase “Included with Net Zero Cloud .”
    
    - If the dataset is included with Net Zero Cloud , click **Get It Now**.
    - If the dataset is from another provider, click **Add to Cart**. After you pay, the dataset is available in Net Zero Cloud.
4. Return to the Load Reference Data page and refresh the page.
    
    Net Zero Cloud increments the number next to the emissions factor dataset that you acquired.
5. Click **Load Dataset**, and then confirm the upload.
    
    Net Zero Cloud limits the number of records that you can upload at one time.