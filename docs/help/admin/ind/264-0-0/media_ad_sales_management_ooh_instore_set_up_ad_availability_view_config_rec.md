---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ca62783b33d960a721335a1c932cabdcb2166b2331b4d055f0d43115b327283
title: Configure Ad Availability View Configuration Records for Out-of-Home and In-Store Media Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_ad_availability_view_config_rec.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_ad_availability_view_config_rec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21dfa25969fe5167ff50a03cd168722cee7bedddcd511e60f49b124018d5cc36
description: Configure the map list view, filters, and side panel tabs that planners use to discover out-of-home (OOH) and in-store inventory. Salesforce stores each configuration as an ad availability view configuration record.
products:
  - Media
release: "264"
---
# Configure Ad Availability View Configuration Records for Out-of-Home and In-Store Media Planning

Configure the map list view, filters, and side panel tabs that planners use to discover out-of-home (OOH) and in-store inventory. Salesforce stores each configuration as an ad availability view configuration record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud—Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d65265e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65265e63 ">To create and edit an ad availability view configuration record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65265e63 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

When planners discover a physical inventory on the map, they can view results, apply filters, and use side panel tabs to review line item details. You control each of these actions with an Ad Availability view configuration record that stores a JSON configuration. Set them up so that OOH and in-store planning shows the right fields, filters, and labels.

1. Set up media type grouping by using the media-types configuration key so locations roll up correctly. Here's a sample configuration snippet:
    
    ```json
    {
      "Linear":                ["TV", "Linear", "National TV"],
      "Digital":               ["Digital"],
      "OOH":                   ["Out-of-Home"],
      "Subscription Services": ["Subscription Services"],
      "In-Store":              ["In-Store", "Stores", "Warehouse"]
    }
    ```
2. Configure the columns that appear in the map's list view:
    
    - For OOH, create an Ad Availability view configuration record with these details, and set its configuration value to a JSON configuration:
        - Configuration Type: Screen
        - Configuration Key: location-list-view-grid
        - Media Type: Out-of-Home
    
    To configure the map list view for OOH products, use this sample JSON snippet:
    
    ```
    {
      "location": {
        "content": {
          "name": "Location List View Grid",
          "key": "location-list-view-grid",
          "columns": [
            {
              "entityName": "AdSpaceSpecLocation",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Location Name",
              "showOnGrid": true,
              "width": 200
            },
            {
              "entityName": "AdSpaceSpecification",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Screen Name",
              "showOnGrid": true,
              "width": 270
            },
            {
              "entityName": "Product2",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Product Name",
              "showOnGrid": true,
              "width": 180
            }
          ]
        }
      }
    }
    ```
    
    Each object in the `columns` array defines one column. You can configure fields from Products, Ad Space Specifications, Ad Space Spec Locations, and Locations.
    
    - For in-store, create an Ad Availability view configuration record with these details, and set its configuration value to a JSON configuration:
        - Configuration Type: Screen
        - Configuration Key: location-list-view-grid
        - Media Type: In-Store
    
    To configure the map list view for in-store products, use this sample JSON snippet:
    
    ```
    {
      "location": {
        "content": {
          "name": "Location List View Grid",
          "key": "location-list-view-grid",
          "columns": [
            {
              "entityName": "Location",
              "fieldApiName": "Name",
              "datatype": "STRING",
              "label": "Location Name",
              "showOnGrid": true,
              "width": 200
            }
          ]
        }
      }
    }
    ```
    
    Each object in the `columns` array defines one column. You can configure fields from the Locations object.
3. Configure filter panel fields so planners can narrow physical inventory based on campaign briefs and audience requirements.
    
    Create an ad availability view configuration record with the Filter configuration type and the `location-attributes` configuration key. Each object in the `fields` array defines one filter field.
    
    ```
    {
      "filterData": {
        "label": "Advance Filter",
        "isVisible": true,
        "key": "location-attributes",
        "fields": [
          {
            "entityName": "AdSpaceSpecLocation",
            "fieldApiName": "Name",
            "datatype": "String",
            "isVisible": true,
            "label": "Ad Space Spec Location Name"
          },
          {
            "entityName": "AdSpaceSpecification",
            "fieldApiName": "Name",
            "datatype": "String",
            "isVisible": true,
            "label": "Ad Space Spec Name"
          }
        ]
      }
    }
    ```
    
    Filter configurations don’t support lookup fields. You can configure fields from Products, Ad Space Specifications, Ad Space Spec Locations, and Locations.
4. Configure the side panel tabs for each media type.
    
    Create an ad availability view configuration record for each media type, with the Screen configuration type and the configuration key `sidepanel`.
    
    OOH configuration:
    
    ```
    {
      "tabsMetadata": [
        { "label": "Line Item", "isVisible": true, "flowApiName": null, "key": "lineitemdetails", "isSelected": true },
        { "label": "Screens", "isVisible": true, "flowApiName": null, "key": "locations", "isSelected": false },
        { "label": "Attribute", "isVisible": true, "flowApiName": null, "key": "attributes", "isSelected": false }
      ]
    }
    ```
    
    In-store configuration:
    
    ```
    {
      "tabsMetadata": [
        { "label": "Line Item", "isVisible": true, "flowApiName": null, "key": "lineitemdetails", "isSelected": true },
        { "label": "Stores", "isVisible": true, "flowApiName": null, "key": "locations", "isSelected": false },
        { "label": "Product SKUs", "isVisible": true, "flowApiName": null, "key": "promotedproducts", "isSelected": false },
        { "label": "Attribute", "isVisible": true, "flowApiName": null, "key": "attributes", "isSelected": false }
      ]
    }
    ```
    
    The OOH configuration adds a Screens tab, and the in-store configuration adds Stores and Promoted SKUs tabs. To change a label, or to add or remove a tab, edit the `tabsMetadata` array.
5. Configure the labels for the locations tab.
    
    Create an ad availability view configuration record for each media type, with the **Tab** configuration type and the configuration key `sidepanel-locations`. You can configure the label.
    
    OOH configuration:
    
    ```
    {
      "tabsData": {
        "content": [
          { "section": { "key": "locations", "label": "Screen Locations" } }
        ],
        "additionalData": {
          "labels": {
            "empty-state-header": "Screen locations you select appear here.",
            "empty-state-description": "No screen locations selected yet. Select Add to add locations for this line item.",
            "save-success-message": "Screen locations were updated."
          }
        }
      }
    }
    ```
    
    In-store configuration:
    
    ```
    {
      "tabsData": {
        "content": [
          { "section": { "key": "locations", "label": "Store Locations" } }
        ],
        "additionalData": {
          "labels": {
            "empty-state-header": "Store locations you select appear here.",
            "empty-state-description": "No store locations selected yet. Select Add to add locations for this line item.",
            "save-success-message": "Store locations were updated."
          }
        }
      }
    }
    ```
    
    The locations tab shows a label specific to the media type, such as Screen Locations for OOH and Store Locations for in-store. If no configuration is present, generic labels such as Locations appear instead.