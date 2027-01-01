---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24dd64b9f1296fff777d0d6f4d2d14ce6f469762fc875cac36f964829a5e7e84
title: Data 360 for B2C Commerce Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_intelligence_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_intelligence_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1466248d7135b36346964794f7157bce29b387a8a89aa44c2f1f59016a3e1614
description: When you set up Data 360 for B2C Commerce, you must have certain permissions and requirements configured.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data 360 for B2C Commerce Considerations

When you set up Data 360 for B2C Commerce, you must have certain permissions and requirements configured.

### Required Editions

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120916e46">Permission Sets
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">To manage <span>Data 360</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 "><span>Data 360</span> Admin permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">To manage B2C Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">B2C Commerce User permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">To install <span>Data 360</span> for Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">Commerce Intelligence Admin permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">To use <span>Data 360</span> for Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120916e46 ">Commerce Intelligence User permission set</td>

        </tr>

      </tbody>
    </table>

## CRM Analytics

The included CRM Analytics apps and templates are available only in English.

## Intelligence Analytics Dashboards

To view data in the Intelligence Analytics dashboards, you must have the features associated with the dashboards configured and populated with data.

- Dashboard components that display product performance — To include newly launched product data, activate the products and track orders, and then refresh the Commerce data streams and data transforms. See [https://help.salesforce.com/s/articleView?id=data.c360\_a\_data\_stream\_schedule.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&language=en_US)
- Inventory Intelligence dashboards — Upgrade to the latest version of the Commerce data kit to access the Omnichannel Inventory data model objects. After you upgrade the data kit, Data 360 starts to capture inventory data so that you can view inventory changes.

- **[Refresh Intelligence Analytics Dashboard Data](https://help.salesforce.com/s/articleView?id=cc.b2c_intelligence_data_refresh.htm&release=264.0.0&type=5)**  
    The Intelligence Analytics dashboards rely on up-to-date B2C Commerce data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.
- **[Data 360 for B2C Commerce Assets](https://help.salesforce.com/s/articleView?id=cc.b2c_intelligence_assets.htm&release=264.0.0&type=5)**  
    When the Commerce data kit is intalled in Data 360, all Data 360 assets and data mappings are created. When you install the Intelligence Analytics dashboards, the data transforms run, ingesting Data 360 data and creating the CRM Analytics dashboards and components.