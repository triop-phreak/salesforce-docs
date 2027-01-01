---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d347e32daa08e8483da710819b2e0bbd53697152ecbad179d93b7b56f3a00d55
title: Create an Extended Model Based on a Base Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_create_existing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_existing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b73db04aa6d1f5be4566e780ae219db65c7609b0db9cdb0d23c7543d1f32f512
description: Use an existing semantic model and extend it to create an extended model. When you create an extended model it stays connected to the base model, and the base model remains the single source of truth. Changes made to the referenced model are automatically added to the composed model, but changes made to the composed model aren’t pushed to the base model.
products:
  - Data 360
release: "264"
---
# Create an Extended Model Based on a Base Model

Use an existing semantic model and extend it to create an extended model. When you create an extended model it stays connected to the base model, and the base model remains the single source of truth. Changes made to the referenced model are automatically added to the composed model, but changes made to the composed model aren’t pushed to the base model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4550e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4550e63 ">To create a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4550e63 ">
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

1. In Data Cloud, on the Semantic Layer tab, click **New Model**.
2. Select **Create from Existing Model** and then click **Next**.
    
    A list of semantic models that you have access to appears.
    
    ![Create from Existing Model in the New Semantic Model screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_metrics_override_new_sem_model.png)
3. Select the semantic model to use as the base model, and then click **Next**.
    
    ![Selecting the needed Semantic Model in the New Semantic Model screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Model_Create_Existing_Selected_Models.png)
4. Enter the extended model information.
    
    ![The information fields on the New Semantic Model screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_New_Model_Info.png)
5. Give the model a descriptive name and an API name, and enter an optional description. You can’t change the API name after the model is created.
6. Click **Create**.
    
    After you create an extended model, you can:
    
    - Add new definitions to the extended model independent from the base model.
    - Override definitions from the base model to customize semantic definitions.
    - Delete the base model to remove all its semantic definitions from the extended model and make it an independent model (a semantic model that's not based on any other model).

- **[Override Semantic Definitions in an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_semantic_definitions_in_a_composed_semantic_model.htm&release=264.0.0&type=5)**  
    When you extend a model, the extended model inherits all semantic definitions and their properties from the base model. If you change any property, the updated property is defined as an override. An overridden property is not connected to the base model. As such, your overridden properties are not changed when the base model is updated. Properties without overrides on the other hand, remain connected to the base model data source and receive updates from it, keeping it as the source of truth. If you want to return to the original values, you can always revert the override and resume automatic updates.
- **[Override a Field, Data Object, or Calculated Field Property](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_override_a_field_data_object_or_calculated_field_property.htm&release=264.0.0&type=5)**  
    Learn how to override a semantic definition property in an extended model. The process disconnects one or more definitions from a base model allowing you to keep the custom definition free from updates to the base model.
- **[Override a Calculated Field or Metric in an Extended Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_metrics_calc_fields.htm&release=264.0.0&type=5)**  
    Learn how to override a calculated field or metric in an extended model to preserve custom logic across base model updates. When you override a calculated field's formula or properties, or a metric's definition, that field or metric disconnects from the base model and stops receiving automatic updates.
- **[Override a Data Object Filter in an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_data_object_filter.htm&release=264.0.0&type=5)**  
    Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.
- **[Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5)**  
    Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.
- **[Add Fields to an Extended Model](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_add_fields_to_a_composed_model.htm&release=264.0.0&type=5)**  
    In an extended model, you can add standard or custom fields that weren’t originally selected in the base model. You can edit these fields only in the extended model. They aren’t included in the base model.

#### See Also

- [Override Semantic Definitions in an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_semantic_definitions_in_a_composed_semantic_model.htm&release=264.0.0&type=5 "When you extend a model, the extended model inherits all semantic definitions and their properties from the base model. If you change any property, the updated property is defined as an override. An overridden property is not connected to the base model. As such, your overridden properties are not changed when the base model is updated. Properties without overrides on the other hand, remain connected to the base model data source and receive updates from it, keeping it as the source of truth. If you want to return to the original values, you can always revert the override and resume automatic updates.")
- [Override a Field, Data Object, or Calculated Field Property](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_override_a_field_data_object_or_calculated_field_property.htm&release=264.0.0&type=5 "Learn how to override a semantic definition property in an extended model. The process disconnects one or more definitions from a base model allowing you to keep the custom definition free from updates to the base model.")
- [Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5 "Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.")
- [Add Fields to an Extended Model](https://help.salesforce.com/s/articleView?id=analytics.c360_sl_add_fields_to_a_composed_model.htm&release=264.0.0&type=5 "In an extended model, you can add standard or custom fields that weren’t originally selected in the base model. You can edit these fields only in the extended model. They aren’t included in the base model.")