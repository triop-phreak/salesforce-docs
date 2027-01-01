---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d94613b02d3359fbdacfd7ab5a3306b41085898c9043f6fe6f36c3dd30bc4f8
title: Search Products Across Inventory Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorybatchsearch_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd21f04cac83a61c16b5f7d02bb5c51b199a5fbdb5e9977a420577bd1f67565b
description: Use batch details to search for products and parts stored across multiple inventory locations. Quickly find the inventory you need using configurable search criteria set up by your admin.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Search Products Across Inventory Locations

Use batch details to search for products and parts stored across multiple inventory locations. Quickly find the inventory you need using configurable search criteria set up by your admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4543e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e67 ">To search products based on batch details in your Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e67 ">
              <p>Use Criteria-Based Search and Filter system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Inventory Search system permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note The searchable object, Product Inventory Batch Searchable Field, supports only inventory search and does not support transfer actions through the UI or API.

Search for products and parts across inventory locations based on batch details.

1. Open the page where the admin has added the Criteria-Based Search and Filter component.
2. In the Search Criteria section, specify the batch related criteria that you want to apply for searching products.
    
    The criteria you can use to search for inventory is based on how your Salesforce admin sets up the search criteria configuration in the Criteria-Based Search and Filter settings.
3. Click **Search**.
4. Review the search results.
    
    The display format of the search results and the type of information shown is based on how your Salesforce admin sets up the search criteria configuration in the Criteria-Based Search and Filter settings.
5. To filter the results, select a grouping and aggregation criteria.