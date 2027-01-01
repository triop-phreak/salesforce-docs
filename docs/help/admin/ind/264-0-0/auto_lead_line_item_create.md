---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03ab515993b3a7f5c838b301521b359ce1563f0afe310a3163a4cf6ee7ccc28d
title: Create Lead Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_lead_line_item_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_lead_line_item_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1a0d04f0c1fcbed22830b1e4a5b87f4f0dfd8df22c95026c3b4f935176d1417
description: Relate multiple Lead Line Item records to a Lead record if a prospect is interested in multiple products, such as vehicles, parts, and accessories. If automotive dealers have information on the specific products and services that the leads are interested in, the dealers can focus on the products while engaging with the leads. And if you’re an automotive manufacturer, you must know the type of items a lead is interested in so that you can effectively match and distribute the leads to the right dealer groups.
products:
  - Automotive
release: "264"
---
# Create Lead Line Items

Relate multiple Lead Line Item records to a Lead record if a prospect is interested in multiple products, such as vehicles, parts, and accessories. If automotive dealers have information on the specific products and services that the leads are interested in, the dealers can focus on the products while engaging with the leads. And if you’re an automotive manufacturer, you must know the type of items a lead is interested in so that you can effectively match and distribute the leads to the right dealer groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17710e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17710e63 ">To create lead line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17710e63 ">Partner Lead Management permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that the Product related list is added to the Lead page layout.

1. From the App Launcher, find and select **Leads**.
2. Select the required lead record.
3. In the Products related list, click **New**.
    
    Depending on how your admin configures the Lead page layout, you can access the Products related list as a card on the page layout or from the Related tab.
4. Enter a name for the product.
5. Search for and select the product that the lead is interested in.
    
    A product can be a vehicle model, a specific part or accessory, or even a service.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note Make sure that the product is active and is associated with a standard price book that’s active.
6. In the Quantity field, enter the number of units of the product that the lead is interested in.
7. In the Price Type field, select the type of price, such as quote, offer, or appraisal, associated with the product.
8. In the Interest Type field, select the lead's interest type.
    
    A lead can be interested in buying, selling, leasing, or trading a vehicle, or in a test drive.
9. In the Classification field, select the category of the product, such as new, used, or refurbished.
10. In the Condition field, select the state of the product, especially if it’s a used or refurbished product.
    
    - Excellent
    - Good
    - Fair
    - Poor
    - Unknown
11. In the Item Type field, select the type of item, such as a vehicle, a part, an accessory, or a service.
    
    The picklist values are defined by your admin based on your business requirements.
12. In the Asset Identification Number field, enter the unique identifier of the associated product, such as the vehicle identification number or serial number of an accessory.
    
    Sometimes a lead specifies only the make or model of the vehicle or the type of parts and accessories that they’re interested in. In that scenario, you won’t have any asset identification number to associate with a lead line item. But if a lead is selling a vehicle or trading in their existing vehicle, you can capture the identification number of the specific asset.
13. Save your changes.

![Lead Products related list on Lead.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_lead_line_item_related_list.png)

When you convert the lead to an opportunity, the lead line items automatically get converted to opportunity line items if the required configurations are defined.

#### See Also

- [_Salesforce Help_: Create and Deploy Mappings for Automotive Lead Management](https://help.salesforce.com/s/articleView?id=ind.auto_create_deploy_mappings.htm&release=264.0.0&type=5 "Convert lead line items into opportunity line items and lead preferred sellers into opportunity preferred sellers automatically when you convert a lead into an opportunity. For custom fields ad additional attributes, use the ObjectHierarchyRelationship metadata API to create and deploy field mappings.")