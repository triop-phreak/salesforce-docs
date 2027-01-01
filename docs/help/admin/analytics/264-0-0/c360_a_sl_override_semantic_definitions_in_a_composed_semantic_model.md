---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af59b77b83b21a51b1559a62475e9ea529ec294e43c656eef3aa6a8c39a3b89b
title: Override Semantic Definitions in an Extended Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_override_semantic_definitions_in_a_composed_semantic_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_semantic_definitions_in_a_composed_semantic_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e9c19780d690b5deba33d6e5fe85915a92a2b7e000664f153ca31c0fcf62b41
description: When you extend a model, the extended model inherits all semantic definitions and their properties from the base model. If you change any property, the updated property is defined as an override. An overridden property is not connected to the base model. As such, your overridden properties are not changed when the base model is updated. Properties without overrides on the other hand, remain connected to the base model data source and receive updates from it, keeping it as the source of truth. If you want to return to the original values, you can always revert the override and resume automatic updates.
products:
  - Data 360
release: "264"
---
# Override Semantic Definitions in an Extended Semantic Model

When you extend a model, the extended model inherits all semantic definitions and their properties from the base model. If you change any property, the updated property is defined as an override. An overridden property is not connected to the base model. As such, your overridden properties are not changed when the base model is updated. Properties without overrides on the other hand, remain connected to the base model data source and receive updates from it, keeping it as the source of truth. If you want to return to the original values, you can always revert the override and resume automatic updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21839e59">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e59 ">To edit a semantic model:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e59 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
            <p>AND</p>
            <p style="margin-bottom:0;">Semantic Models object</p>
          </td>

        </tr>
      </tbody>
    </table>

## Identify Overrides

The Semantic Model builder uses visual indicators to show which properties contain an override. A small unlinked blue icon appears next to an overridden property.

## Limitations

Overrides are currently not supported for the following:

- Restricted fields or data objects
- Published Data Source (PDS) semantic models
- Unmapped fields and data objects

## What You Can Override

This table summarizes what you can and can't do for each semantic definition type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Semantic Definition Overrides">
        <caption>Semantic Definition Overrides</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21839e149">Semantic Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21839e152">What you Can Do</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Semantic Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e149 ">Data Object Field (Data Model Object (DMO), Data Lake Object (DLO), Calculated
              Insight, Logical View)</td>

            <td data-label="What you Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e152 ">Override label, description, or visibility. Link an overridden property back to
              the base model field.</td>

          </tr>
          <tr class="">
            <td data-label="Semantic Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e149 ">Data Object (DMO, DLO, Calculated Insight, Logical View)</td>

            <td data-label="What you Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e152 ">
              <ul>
                <li>Override label or description and link a property back to the base model. </li>

                <li>Add new standard or custom fields to Base semantic model data objects (DMO,
                  DLO, logical view). Modify all properties of newly added fields. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Semantic Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e149 ">Calculated Fields</td>

            <td data-label="What you Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e152 ">
              <ul>
                <li>Property Override: Override label, description, or visibility at the property
                  level. Link an overridden calculated field property back to the base model
                  calculated field property. </li>

                <li>Full Calculated Field Override: Override Formula expression, Data Type
                  Aggregation, Sentiment, Data Role, Decimal Places, ‘Treat Null as Zero’,
                  Filters. Link an overridden calculated field back to the base model calculated
                  field.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Semantic Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e149 ">Metrics</td>

            <td data-label="What you Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e152 ">Full Metric Override: Override Metric Display Name, Description, Filter, Time
              Dimension, Additional Dimensions, Insights. Link an overridden metric back to the
              base model metric.</td>

          </tr>
          <tr class="">
            <td data-label="Semantic Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e149 ">Data Object Filter</td>

            <td data-label="What you Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d21839e152 ">Override a filter that is defined on the base model's data objects, or add a
              filter on a data object from the base model, and the filter disconnects from the
              base model. The extended model has the filter you updated or added. Data object
              filters that you leave untouched continue to inherit from the base model.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Override a Field, Data Object, or Calculated Field Property](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_override_a_field_data_object_or_calculated_field_property.htm&release=264.0.0&type=5 "Learn how to override a semantic definition property in an extended model. The process disconnects one or more definitions from a base model allowing you to keep the custom definition free from updates to the base model.")
- [Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5 "Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.")
- [Add Fields to an Extended Model](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_add_fields_to_a_composed_model.htm&release=264.0.0&type=5 "In an extended model, you can add standard or custom fields that weren’t originally selected in the base model. You can edit these fields only in the extended model. They aren’t included in the base model.")