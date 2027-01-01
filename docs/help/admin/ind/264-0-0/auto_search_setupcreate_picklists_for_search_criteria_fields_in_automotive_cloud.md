---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c63b631f705642cc3c39d09231c5b559ba8b3de6286390e3f14b11c684d71d9f
title: Create Picklists for Search Criteria Fields in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupcreate_picklists_for_search_criteria_fields_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupcreate_picklists_for_search_criteria_fields_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b028506fcb58114468b329bf4555e25f6c831e3ec662cb6ba4241129393d0ae9
description: Simplify the vehicle inventory search experience for your users by creating picklists for the search criteria fields. Select picklist-type fields on source objects such as Vehicle, Vehicle Definition, Product, or Location, and map them to similar text-type fields on the Vehicle Searchable Field object. Users don’t need to know the exact value for a search criteria field and type in a value. They can simply select a predefined picklist value for the mapped fields and refine their search results.
products:
  - Automotive
release: "264"
---
# Create Picklists for Search Criteria Fields in Automotive Cloud

Simplify the vehicle inventory search experience for your users by creating picklists for the search criteria fields. Select picklist-type fields on source objects such as Vehicle, Vehicle Definition, Product, or Location, and map them to similar text-type fields on the Vehicle Searchable Field object. Users don’t need to know the exact value for a search criteria field and type in a value. They can simply select a predefined picklist value for the mapped fields and refine their search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64925e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64925e63 ">To create criteria field mappings for a searchable object configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64925e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Make sure that you create a searchable object configuration for Vehicle Searchable Field. Also, if you map custom picklists, first create the corresponding text-type fields on Vehicle Searchable Field.

1. From Setup, enter Criteria in the Quick Find box, then select **Criteria-Based Search and Filter**.
2. On the Searchable Object Configuration tab, click a record.
3. Click **Edit** in the Criteria Field Mappings section.
4. Select one or more source objects.
5. For all Searchable Object Field rows that show fields that don’t require picklists, select **Do not map** in the Source Object column.
6. For each row that shows fields that require picklists, select a source object.
    
    The options that you see here are depend on which objects you selected in step 4.
7. Select the source object field that you want to use for mapping.
8. Repeat steps 5 and 6 for all required search criteria fields that you want to convert into picklists.
9. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

A Salesforce admin at Neo Motors has selected Door Style Type, Fuel Type, and Vehicle Status as criteria fields for vehicle inventory search.

Door Style Type and Fuel Type are picklist fields on Vehicle Definition.

Vehicle Status is a picklist field on Vehicle.

The admin creates a searchable object configuration for Vehicle Searchable Field.

The admin creates the following Criteria Field Mappings:

  
| Searchable Object Field | Source Object | Source Object Field |
| --- | --- | --- |
| Door Style Type | Vehicle Definition | Door Style Type |
| Fuel Type | Vehicle Definition | Fuel Type |
| Vehicle Status | Vehicle | Vehicle Status |

A user wants to search for vehicles that have Gull Wing door style, Diesel fuel type, and whose status is In Service. The user can select these picklist values during search for the Door Style Type, Fuel Type, and Vehicle Status fields respectively. They don’t need to type in the values for these fields.

All global picklist values from the source object are available for selection after the text fields on Vehicle Searchable Field object are converted into picklists.

You can also map custom picklist fields with the text fields on Vehicle Searchable Object. For example, Business Brand Name is a text field on the Vehicle Searchable Field object that’s derived from the Business Brand Name field on Product by default. But Neo Motors uses a custom picklist field on Product called Car Brand to capture the brand information and has picklist values such as NeoVista, NeoElectra, and NeoLux. The admin can map the Business Brand Name field on the Vehicle Searchable Object object with the custom picklist field Car Brand on the source object Product. Users can select a brand name for search, rather than entering the name of the brand.

After you create Criteria Field Mappings for a searchable object configuration record, the mappings are applied to all searchable object configurations that use the same searchable object.

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&language=en_US)