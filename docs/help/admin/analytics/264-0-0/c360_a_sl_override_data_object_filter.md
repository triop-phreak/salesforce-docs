---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df8ecddceb431c074fd677784fe40a66fafff6d09014285462c7aca091d74097
title: Override a Data Object Filter in an Extended Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_override_data_object_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_data_object_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c66cb25abd126f65eb59f41f9255babe6853bfab16b10884598dfe9484788618
description: Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.
products:
  - Data 360
release: "264"
---
# Override a Data Object Filter in an Extended Semantic Model

Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21188e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21188e63 ">To edit a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21188e63 ">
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

**Before you begin:**

Create an extended model with [Create an Extended Model Based on a Base Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_existing.htm&release=264.0.0&type=5 "Use an existing semantic model and extend it to create an extended model. When you create an extended model it stays connected to the base model, and the base model remains the single source of truth. Changes made to the referenced model are automatically added to the composed model, but changes made to the composed model aren’t pushed to the base model.").

A data object filter limits the rows of a data object that a semantic model returns. From an extended model, an edit to a base model filter, or a new filter on a data object from the base model, disconnects the whole filter. The extended model keeps the filter you saved. Changes that you make to the filter in the base model stay in the base model and don't apply to the extended model that includes the override.

1. In the Semantic Model builder, open the extended model.
2. Edit a data object filter that the base model defines, or add a data object filter on a data object that the base model defines.
3. Save your changes.
4. When prompted, confirm the override.

Queries on the extended model use the filter you saved.

To use the base-model filter again, revert the override. The steps are in [Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5 "Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.").

#### See Also

- [_Salesforce Help_: Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&language=en_US)
- [_Salesforce Help_: Create an Extended Model Based on a Base Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_existing.htm&language=en_US)