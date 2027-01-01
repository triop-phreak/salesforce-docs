---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42480a99ba726282dae27276e620b82bdf6a7132a22afb8ec546ac5b7d7fcdf8
title: Search for and Transfer Products Across Inventory Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorysearch_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c37415e916858fc23a7f81393384ee062c77a12a4b8aaf5e015448f5c3fb659
description: Monitor inventory stock across inventory locations by searching for products and parts based on their business brand, product family, model year, and other key attributes. Review the available quantity of products at an inventory location and transfer serialized and non-serialized products to another location easily. After products are transferred, ensure that they're received to maintain accurate inventory information.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Search for and Transfer Products Across Inventory Locations

Monitor inventory stock across inventory locations by searching for products and parts based on their business brand, product family, model year, and other key attributes. Review the available quantity of products at an inventory location and transfer serialized and non-serialized products to another location easily. After products are transferred, ensure that they're received to maintain accurate inventory information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31672e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31672e70 ">To transfer products in your Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31672e70 ">
              <p>Use Criteria-Based Search and Filter system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Inventory Search system permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Search for products and parts across inventory locations.
    1. Open the page where the admin has added the Criteria-Based Search and Filter component.
    2. In the Search Criteria section, specify the criteria that you want to apply for searching products.
        
        The criteria you can use to search for inventory is based on how your Salesforce admin sets up the search criteria configuration in the Criteria-Based Search and Filter settings.
    3. Click **Search**.
    4. Review the search results.
        
        The display format of the search results and the type of information shown is based on how your Salesforce admin sets up the search criteria configuration in the Criteria-Based Search and Filter settings.
    5. To filter the results, select a grouping and aggregation criteria.
2. Transfer serialized and non-serialized products across inventory locations.
    1. In the Search Results section, select the products that you want to transfer.
    2. Click the Product Transfer action.
        
        The name of the action in the Search Results section is the same as the name of the search result action that's related to the search criteria configuration in the Criteria-Based Search and Filter settings.
    3. Search and select a destination location, and then select **Next**.
    4. Review the details of the products that you're transferring.
        
        You can review the on-hand, allocated, and available quantities for the products at the source location.
    5. Enter the transfer quantity for each product.
        
        Ensure that the transfer quantity is a positive number that's less than the product's available quantity.
    6. Optionally, indicate whether the quantity being transferred is unusable, and select an Unusable Quantity Type (Damaged, Expired, Lost, or another configured value).
    7. If you only selected non-serialized products to be transferred, click **Create**.
        
        You receive a notification after the product transfers are created.
    8. If you selected even one product that is serialized, click **Next**.
    9. For each product at a source location, search for and select the serial numbers of the serialized products to be transferred.
    10. Click **Create**.
        
        You receive a notification after the product transfers are created. A Product Transfer record is created for each product item that's transferred.

Ensure that the products are received after they're transferred. Use Product Transfer and Product Transfer State records to understand the status of product transfers. Get more information about inventory transfer and stock in Product Item, Product Transfer History, Serialized Product, Product Item Transaction, and Serialized Product Transaction records.