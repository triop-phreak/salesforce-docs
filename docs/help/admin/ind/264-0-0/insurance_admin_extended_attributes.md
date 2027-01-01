---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86e9e7689fa422b2f29557505a586b10f0f00a18885eef2eff475b0b4f5eb107
title: Create Extended Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_extended_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_extended_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f0821ff54eecccfa1ff1660fd9fe32a572b0733bd6f250b8505344a9055fb06
description: Use extended attributes to centralize data and reduce duplication errors by dynamically pulling information from existing records, such as Contact or Account objects. For example, when adding a driver to a policy, extended attributes can automatically populate the driver’s contact information from a linked Contact record.
products:
  - Insurance
release: "264"
---
# Create Extended Attributes

Use extended attributes to centralize data and reduce duplication errors by dynamically pulling information from existing records, such as Contact or Account objects. For example, when adding a driver to a policy, extended attributes can automatically populate the driver’s contact information from a linked Contact record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d323103e49">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d323103e49 ">To create extended attributes:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d323103e49 ">Manage Product Catalog</td>
        </tr>
      </tbody>
    </table>

To create an extended attribute, select a reference object and a field on that object. You can then associate the extended attributes with specific products.

- **[Modify the Product Classification Attribute Reference Object Picklist](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_attribute_reference_object_picklist.htm&release=264.0.0&type=5)**  
    For each object you want to make available for extended attributes, add the API name to the Product Classification Attribute object.
- **[Configure Product Classification Attributes to Be Extended Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_extend_attributes.htm&release=264.0.0&type=5)**  
    To make an extended attribute available across products in the same classification, update the product classification. For example, you can add the member first name and last name as extended attributes for all the products inheriting the product classification “Driver.”
- **[Create the ID Extended Attribute](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_id_extended_attribute.htm&release=264.0.0&type=5)**  
    Whenever you configure an extended attribute from a field on a reference object, create an extended attribute for that object’s ID field on the same product or product classification.
- **[Update Existing Extended Attribute Definitions](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_extended_attributes.htm&release=264.0.0&type=5)**  
    Prior to the Summer '25 release, AttributeNameOverride was used to look for an object in the record picker. If you have extended attribute definitions created prior to that release, check them to be sure the Code field of the attribute definition is set to the object's API name.

#### See Also

- [Dynamic Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&language=en_US)
- [Create Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&type=5&language=en_US)