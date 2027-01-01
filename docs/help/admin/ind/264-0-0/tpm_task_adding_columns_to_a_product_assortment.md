---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a55585817ad4b5ddc552c6cbb8fd5f1bfab121d86a83827708d8219f966d01d6
title: Customize the Product Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_adding_columns_to_a_product_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_adding_columns_to_a_product_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dd97050984bc1cb9cdf00f84b88c712e4e2c20532d9e5998cbfe63fbcf9dbe2
description: Based on your requirement, you can customize the product grid—add columns, change the order of the columns, and configure search criterion.
products:
  - Consumer Goods
release: "264"
---
# Customize the Product Grid

Based on your requirement, you can customize the product grid—add columns, change the order of the columns, and configure search criterion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82224e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82224e66 ">To customize the product assortment grid:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82224e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Add a field to the Product grid.
    1. Create a field in the Product or Assortment Product object, if necessary.
        
        See [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US).
    2. Open the TPMAssortmentGridFields field set of the Product object or the Assortment Product object, and then add a new or an existing field to the field set.
        
        The new field becomes available in the Product Assortment Grid and is added after the last field of the object that the field set belongs to.
2. Create individual setting for the fields added to the Product grid.
    1. From Setup, in the Quick Find box, enter Custom Metadata Types and select **Custom Metadata Types**.
    2. Click **Manage Product Assortment Grid Settings**.
    3. Click **New**.
    4. Enter a name for the grid setting that’s used by APIs and managed packages.
        
        The name must begin with a letter and must contain only alphanumeric characters and underscores. The name must not end with an underscore and must not contain two consecutive underscores.
    5. For the Object Type, select the API name of the object that the field belongs to.
    6. Enter the field name used by APIs and managed packages.
        
        The name must begin with a letter and must contain only alphanumeric characters and underscores.
    7. Select the sales organization that the setting applies to.
        
        If you don’t specify a sales organization, the setting applies to all sales organizations.
    8. In the Field Wrapper Name, enter a custom name for the field.
    9. Select an assortment record type.
        
        For example, you can apply this setting to Assortment Lists. If you don't select a record type, the setting applies to all record types.
    10. To make the field mandatory in the grid, select **Required**.
    11. To make the field editable by a user, select **Editable**.
    12. To use the field as a parameter for search, select **Free Text Filter**.
    13. Enter a number for sorting.
        
        This number determines the position of the column in the grid. For example, if you specify sort as 1 for a new field, the column appears as the second column of the grid. If you want the new field to appear as the first column, enter sort as 0.
    14. To make the field visible in the grid, select **Visible**.
    15. Specify the width of the column.
    16. Enter the maximum and minimum width of the column.
    17. Specify the data type attributes for field values as a JSON.
        
        The supported attributes are: maximumFraction, Digits, maximumSignificantDigits, maxLength, picklist, Option, and currencyCode. Here’s a sample JSON.
        
        `{   "maximumFractionDigits": 3,   "maximumSignificantDigits": 2,   "maxLength": 30,   "picklistOption": {     "active": true,     "defaultValue": false,     "label": "Commodity",     "validFor": null,     "value": "Commodity"   },   "currencyCode": "EN" }`
    18. To give users limited access to the setting, select **Protected Component**.
        
        See [Protection and Privacy Options for Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_protection.htm&type=5&language=en_US).
    19. Save your changes.