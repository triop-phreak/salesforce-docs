---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3df7776a6de8747bb597cb77aeefbd1f0b88a6afbc9161b5541816e69e944a5
title: Load Product Defaults from PCM to a Constraint Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_load_product_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_load_product_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b36fbb6b6e3559cac987230ce21c5d90db3b3b781f488f8ad98ce351a7142a6f
description: Include product defaults defined in Product Catalog Management (PCM), such as attributes, attribute values, and custom and standard fields, when you import products to a Constraint Modeling Language (CML) constraint model.
products:
  - Revenue Cloud
release: "264"
---
# Load Product Defaults from PCM to a Constraint Model

Include product defaults defined in Product Catalog Management (PCM), such as attributes, attribute values, and custom and standard fields, when you import products to a Constraint Modeling Language (CML) constraint model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d183649e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183649e81 ">To import object data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183649e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

When you use a constraint tag to read a value from a `SalesTransactionItem` field, such as `“ProductCode__c”`, the value is fetched at runtime and passed to the constraint engine. You can use the product field name to directly fetch the field value from Product2. The value is cached at the time of model activation. Changes made to the value after model activation aren’t reflected at runtime. You must deactivate and reactivate the model to update the field value.

To load referenced product field values into CML constraints, turn on Read access to the Product object for the Constraint Rules Engine Licenseless permission set.

1. In Setup, enter Permission Sets in Quick Find and select Permission Sets.
2. Select the Constraint Rules Engine Licenseless permission set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If the Constraint Rules Engine Licenseless permission set for the Platform Integration User isn't available in your org, contact Salesforce Customer Support.
3. In the Apps section of the setup page for Constraint Rules Engine Licenseless permission set, select Object Settings.
4. For the Products object, turn on Read permission for Object Permissions and for the fields that you want to reference in the CML constraint.
5. To reference product field values in a constraint by using CML Editor, include the `productField` attribute annotation in the constraint to map a CML attribute to the corresponding product field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When you use Visual Builder to import products from PCM, Constraint Rules Engine automatically includes field values.