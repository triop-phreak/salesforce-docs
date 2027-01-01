---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c32c9c9c4bf022a008116e6e895613df926a166d1ff3fc472b2595ba0eeea2
title: Customize the Products Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_customize_the_products_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_customize_the_products_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b319593b308ef34cf6feb4ba118c19881a0673d4ddfa8add5a8a42ad729b0f1
description: You can configure additional columns (attributes) on the Products grid, from related objects, without custom development. Attribute configuration is specific to an assortment type and an attribute configured for one assortment type doesn't appear on assortments of a different type.
products:
  - Consumer Goods
release: "264"
---
# Customize the Products Grid

You can configure additional columns (attributes) on the Products grid, from related objects, without custom development. Attribute configuration is specific to an assortment type and an attribute configured for one assortment type doesn't appear on assortments of a different type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11468e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11468e49 ">To customise the product grid:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11468e49 ">Retail Execution Foundation</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select Assortment Product UI Configurations.
2. On the Assortment Product UI Configuration page, click New.
3. For the new attribute record, enter a Label and Name.
    
    Provide these details:
    
     
    | Field | Description |
    | --- | --- |
    | Field API Name | Stores the API name for the field, which must start with a letter and contain only alphanumeric characters and underscores. |
    | Field Label | Stores the label shown for the field in the user interface. |
    | Object Name | Stores the API name of the object. |
    | Assortment Type | Specifies the assortment type for the configuration setting. |
    | Internal Organization Unit Name | Stores the Internal Organization Unit name for the configuration. When blank, the configuration is applied to all Internal Organization Units. |
    | Display Order | Specifies the numeric position that determines the column order in the Products grid. |
    | Field Width | Stores the column width as a percentage and overrides the default width when specified. |
    | Type Attributes | Stores JSON-formatted configuration that extends the typeAttributes properties of the Lightning datatable component. |
4. Set the attribute's behavior by selecting the following check boxes:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Visible</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the field appears in the Products grid.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Searchable</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the field can be used as a search parameter in the Products grid.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sortable</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the Products grid can be sorted by the field.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Editable</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the field can be edited in the Products grid.</td></tr></tbody></table>
5. Click Create.