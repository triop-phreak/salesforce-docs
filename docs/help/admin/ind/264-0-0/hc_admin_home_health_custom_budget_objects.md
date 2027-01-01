---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 529e3edbae88da284f18c684371e017f538b8dc80398c51a2969b5cbcec6b353
title: Set Up Custom Objects for Additional Benefits and Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_custom_budget_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_budget_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7799dcfa58a6f05fa9b14537efb9ffc45a951cf493dbb3fc9aadff5f679a1476
description: Create custom objects to store the information about additional benefits and quotes for patients from invoices or other expenses. These benefits are available to patients in addition to the standard benefits from member plans and product catalogs. The custom objects help your care coordinators to track and include the additional benefits and quotes in the overall budget calculation, facilitating detailed and accurate financial management of home healthcare.
products:
  - Health
release: "264"
---
# Set Up Custom Objects for Additional Benefits and Quotes

Create custom objects to store the information about additional benefits and quotes for patients from invoices or other expenses. These benefits are available to patients in addition to the standard benefits from member plans and product catalogs. The custom objects help your care coordinators to track and include the additional benefits and quotes in the overall budget calculation, facilitating detailed and accurate financial management of home healthcare.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171777e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171777e66 ">To create a custom object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171777e66 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Depending on your business needs, you can store the additional benefits and quotes in a single custom object or two separate objects.

1. [Create a custom object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&type=5&language=en_US) with these mandatory fields for storing additional benefits.
    
    | Field | Data Type | Description |
    | --- | --- | --- |
    | Benefit Name | Text | Name of the benefit. |
    | Unit Price | Currency | Price per unit of the benefit. |
    | Unit Count | Number | Total unit count of the benefit. |
    
    Name these fields based on your preference but use the exact data types to ensure seamless integration. Add extra fields to the object, if necessary.
2. [Create a custom object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&type=5&language=en_US) with these mandatory fields for storing additional quotes.
    
    | Field | Data Type | Description |
    | --- | --- | --- |
    | Quote Name | Text | Name of the quote. |
    | Created Date | Date | Date of creation of the quote. |
    | Total Cost | Currency | Total cost of the quote. |
    | Product Names | Long Text Area | Products associated with the quote. |
    
    Name these fields according to your preference but use the exact data types to ensure seamless integration. Add extra fields to the object, if necessary.

The custom objects are now ready to store the information about patient's additional benefits and quotes.

#### See Also

- [_Salesforce Help_: Create Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&type=5&language=en_US)
- [_Salesforce Help_: Fields for Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate.htm&type=5&language=en_US)