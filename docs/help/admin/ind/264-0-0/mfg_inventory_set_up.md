---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39b1122718647e267e86b7c836a722543393b14ccc0a54c5680b32a7586dfb9a
title: Inventory Search Experience Setup for Manufacturers (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_inventory_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7e93e2b8006c64025ac3651c1478592213403f778abbf3b1d84b6143b61e33
description: Build a search experience to help inventory managers and service managers at manufacturing companies get visibility into their inventory stock. You can control how users can search inventory units, how results appear, and how users can act upon search results. Set up the search by configuring Product Inventory Searchable Field as the searchable object that consolidates searchable inventory data. Configure the search query criteria and define actions that can be taken on the search results.
products:
  - Manufacturing
release: "264"
---
# Inventory Search Experience Setup for Manufacturers (Example)

Build a search experience to help inventory managers and service managers at manufacturing companies get visibility into their inventory stock. You can control how users can search inventory units, how results appear, and how users can act upon search results. Set up the search by configuring Product Inventory Searchable Field as the searchable object that consolidates searchable inventory data. Configure the search query criteria and define actions that can be taken on the search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Prepare Your Org

Turn on the required features in Setup, assign users the required permission sets, and customize page layouts for inventory objects. See [Workflow for Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorysearch_workflow.htm&language=en_US).

## Create a Searchable Object Configuration

Create a searchable object configuration called Product and Part Inventory Search that defines Product Inventory Searchable Field as the searchable object for the inventory search. A searchable object consolidates inventory data that’s spread across multiple objects and is the basis of the search experience. Select an activated copy of the Update Product Inventory Searchable Field Values data processing engine (DPE) template as the data synchronization job that populates and updates data in the searchable object.

Criteria Field Mappings: Define criteria field mappings in the searchable object configuration to let users select a search criteria value from a picklist rather than typing it out. For example, to use inventory location type as a search criteria that appear as a picklist in the search pane, create a criteria field mapping between the Inventory Location Type field in the Product Inventory Searchable Field object and its source object field, which is the Inventory Location Type in the Location object.

You can create these criteria field mappings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.55263157894737%">
          <col style="width:33.223684210526315%">
          <col style="width:33.223684210526315%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d96552e99">Criteria Field Mapping</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e105">Searchable Object Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e108">Source Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e111">Source Object Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e105 ">InventoryLocationType</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e108 ">Location</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e111 ">LocationType</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e105 ">ParentInventoryLocationType </td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e108 ">Location</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e111 ">LocationType</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e105 ">TotalQuantityUnitOfMeasure</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e108 ">ProductItem</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e99 d96552e111 ">QuantityUnitOfMeasure</td>

          </tr>
        </tbody>
      </table>

Result Field Mapping: Define result field mappings to let users click the hyperlink of a search result to navigate to its record. For example, to show account names as a hyperlinks in the search results, create a result field mapping between the Account Name field in the Product Inventory Searchable Field object and its source field, the Account ID field in the Product Inventory Searchable Field object.

You can create these result field mappings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d96552e178">Result Field Mapping </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e184">Searchable Object Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e187">Source Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96552e190">Source Object Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">AccountName</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">AccountId</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">BusinessBrandName</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">BusinessBrandId</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">InventoryLocationName</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">InventoryLocationId</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">Name</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">ProductItemId</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">ParentInventoryLocationName</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">ParentInventoryLocationId</td>

          </tr>
          <tr class="">
            <td data-label="Searchable Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e184 ">ProductName</td>

            <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e187 ">ProductInvSearchableField</td>

            <td data-label="Source Object Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d96552e178 d96552e190 ">ProductId</td>

          </tr>
        </tbody>
      </table>

## Create a Search Action Configuration

To help users can use a product transfer action to transfer the products that appear in search results, create a search action configuration. Create a search action configuration with these values.

- Name: Product Transfer
- API Name: Product\_Trasnfer
- Action Type: LightningWebComponent
- Action Reference: Product Transfer

## Create a Search Criteria Configuration

Create a search criteria configuration called Product and Parts Inventory Search and Transfer to build the inventory search experience for users. A search criteria configuration determines how users can use the search criteria, how results are shown, and what actions can be taken on the search results.

Select Product Inventory Searchable Field as the searchable object. Select Product and Part Inventory Search as the searchable object configuration for the search criteria configuration.

Review the ways in which you can configure the search criteria and what you can configure for inventory search.

Criteria Field: Select these fields in the searchable object to use the as the search criteria.

- Product Family
- Product ID
- Location ID
- Inventory Location Type
- Model Name
- Make Name
- Model Year
- Product Manufacturer Name
- Product Version Name
- Product Item ID

Result Display Fields: Select List as the display type. Select these fields from the searchable object that will be displayed as columns for search results.

- Product Name
- Inventory Location Name
- Total Quantity At Location
- Total Quantity Unit Of Measure

Result Aggregation Fields: Select these fields from the searchable object as search result grouping and aggregating criteria.

- Inventory Location Name
- Inventory Location Type
- Model Name
- Make Name
- Business Brand

If a user selects Inventory Location Type as the Grouping and Aggregation Criteria when performing a search, they can see results grouped by the inventory location type of the inventory units, such as Distributor Standard Inventory and Vendor Standard Inventory. They can also see the number of records for each inventory location type. They can click an inventory location type to focus on records with that inventory location type.

Result Sorting Fields: Select these fields from the searchable object as search result sorting criteria.

- Product Name
- Product Manufacturer Name
- Inventory Location Name
- Inventory Location Type
- Total Quantity At Location

Search Result Actions: Select the Product Transfer action configuration to use the product transfer action with this search criteria configuration.

## Add the Search Component to a Page

To help inventory managers and service managers search inventory data easily, in the Home page in the Manufacturing app, add the Criteria-Based Search and Filter component. Select Product and Parts Inventory Search and Transfer as the search configuration.

#### See Also

- [Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US)