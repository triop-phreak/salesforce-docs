---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3217770bc7634cb4c82bd9e05676b7cb54bb7029d317c6d4f78cd595cb42d83
title: Override a Field, Data Object, or Calculated Field Property
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_sl_override_a_field_data_object_or_calculated_field_property.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_sl_override_a_field_data_object_or_calculated_field_property.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b204e952a3ef7afab6be20a372404fe8f68214c49932154e1b209930894aaaa
description: Learn how to override a semantic definition property in an extended model. The process disconnects one or more definitions from a base model allowing you to keep the custom definition free from updates to the base model.
products:
  - Data 360
release: "264"
---
# Override a Field, Data Object, or Calculated Field Property

Learn how to override a semantic definition property in an extended model. The process disconnects one or more definitions from a base model allowing you to keep the custom definition free from updates to the base model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8185e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8185e63 ">To edit a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8185e63 ">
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

Verify you have created a [composed model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_existing.htm&release=264.0.0&type=5 "Use an existing semantic model and extend it to create an extended model. When you create an extended model it stays connected to the base model, and the base model remains the single source of truth. Changes made to the referenced model are automatically added to the composed model, but changes made to the composed model aren’t pushed to the base model.").

1. Open the extended model in the Semantic Model builder and locate the field, data object, or calculated field you want to override.
2. Click **Edit Properties**.
3. Click the property that you want to change and enter a new value.
4. When prompted, confirm the override.
    1. For a single property: click **Override \[Property Name\] Settings**.
    2. For multiple properties: click **Override Selected Properties**.
5. **Save** your changes.

When the override is complete, the connection between the original property in the base data model and the overridden property in the extended data model is severed. An icon indicates that the property has an override applied. Updates made to the base model aren’t reflected in the overridden property. All other properties remain connected and receive updates.

#### See Also

- [Revert Overrides](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_revert_overrides.htm&release=264.0.0&type=5 "Learn how to reconnect semantic definitions to an associated base model. This action reverts the semantic definition back to the current value of the base model. It doesn't delete the extended model.")