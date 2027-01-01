---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55a928d69d8013e6581c57b1a3d82cb949811402595f486574b420338014341b
title: Create Product Attributes in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_dyn_create_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c751a3cade55a1b995b340deb6f5defcad68725bf3a7fefe97feaac328df71f
description: Create attributes to capture the characteristics or properties of products. You can define details such as attribute name, label, data type while creating an attribute.
products:
  - Revenue Cloud
release: "264"
---
# Create Product Attributes in Revenue Cloud

Create attributes to capture the characteristics or properties of products. You can define details such as attribute name, label, data type while creating an attribute.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56352e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56352e64 ">To create dynamic attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56352e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Attributes**.
2. From the Attribute Definitions list view, click **New**.
3. In the New Attribute Definition window, enter these field values:
    1. For Label enter the attribute label that runtime systems can use as a display name for the attribute.
    2. For Source System ID, enter a unique identifier for the attribute in an external system that stores the attribute definitions.
    3. For Data Type, select the type of data that the attribute holds. If you select Picklist, select a picklist from the Picklist field.
    4. If this attribute is a required attribute, select **Required**. You can override this property when you assign the attribute to a product classification, or when a product inherits the attribute.
    5. To activate an attribute select **Active**.
        
        You can assign only active attributes to Product Classifications and Attribute Categories.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Before you deactivate any attribute, ensure that it isn’t in use in any Products or Product Classifications.
    6. Enter a description for the attribute.
    7. Enter a description for the attribute value.
    8. Enter a Default Help Text. This field can store useful information for runtime users.
4. Save your changes.