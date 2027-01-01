---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e953311f846794c63d82c70439d7f453503b331b044e324ca44926b496b85cd
title: Data 360 for B2B Commerce Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_intelligence_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1fa848ade4b2e261e2728058c53faa4c5c8a693a635198b89c31ea94041137e
description: When you set up Data 360 for B2B, you must have certain permissions and requirements configured.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Data 360 for B2B Commerce Considerations

When you set up Data 360 for B2B, you must have certain permissions and requirements configured.

### Required Editions

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47357e45">Permission Sets
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">To manage <span>Data 360</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 "><span>Data 360</span> Admin permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">To manage Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">Commerce User permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">To install <span>Data 360</span> for Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">Commerce Intelligence Admin permission set</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">To use <span>Data 360</span> for Commerce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47357e45 ">Commerce Intelligence User permission set</td>

        </tr>

      </tbody>
    </table>

## CRM Analytics

The included CRM Analytics apps and templates are available only in English.

## Intelligence Analytics Dashboards

To view data in the Intelligence Analytics dashboards, you must have the features associated with the dashboards configured and populated with data.

- Dashboard components that display product performance — To include newly launched product data, activate the products and track orders, and then refresh the Commerce data streams and data transforms. See [Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&language=en_US).
- Dashboard components that display searches — Viewing search information requires an active site and some available searches from existing individuals. See [Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&language=en_US).
- Inventory Intelligence dashboards — Upgrade to the latest version of the Commerce data kit to access the Omnichannel Inventory data model objects. After you upgrade the data kit, Data 360 starts to capture inventory data so that you can view inventory changes.
- Viewing product variations—The Inventory Intelligence Analytics dashboard includes product variations. See [Add Product Variations and Attributes with Guided Setup](https://help.salesforce.com/s/articleView?id=commerce.comm_var_att_guided_setup.htm&language=en_US).

- **[Refresh Intelligence Analytics Dashboard Data](https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_data_refresh.htm&release=264.0.0&type=5)**  
    The Intelligence Analytics dashboards rely on up-to-date data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.
- **[Data 360 for B2B Commerce Assets](https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_assets.htm&release=264.0.0&type=5)**  
    When you install the Commerce data kit in Data 360, all Data 360 assets and data mappings are created. When you install Intelligence Analytics, the data transforms run, ingesting Data 360 data and creating the CRM Analytics dashboards and components.