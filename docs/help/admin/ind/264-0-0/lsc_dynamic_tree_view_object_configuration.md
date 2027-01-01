---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cb0dc5ca4ec2eef0e74a821462543af855cf988a5af3e450028321182bd5b5
title: Create Object Configurations for a Dynamic Tree View Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_dynamic_tree_view_object_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_dynamic_tree_view_object_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad413016229080af66e1fb4a6af032a48e51573437e430cda21bb58972acc3c4
description: Configure the data that you want to show for each object in a Life Sciences Cloud for Customer Engagement Dynamic Tree View component.
products:
  - Life Sciences
release: "264"
---
# Create Object Configurations for a Dynamic Tree View Component

Configure the data that you want to show for each object in a Life Sciences Cloud for Customer Engagement Dynamic Tree View component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126820e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126820e64 ">To create a dynamic tree view object configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126820e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126820e64 ">To create, edit, and delete field sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126820e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you create a dynamic tree view object configuration, create field sets for each object that you want to show in the component. Field sets define the fields shown in the component itself and in an info icon on the component. Then, create the dynamic tree view object configurations.

1. From the App Launcher, find and select **Admin Console**, and then select **Component Library**.
2. Select **Dynamic Tree View Object Configurations**, and then create one.
3. Enter the basic details, such as the name for the dynamic tree view object configuration and whether it’s active.
4. Enter the API name of the object that this configuration represents in the dynamic tree view component.
5. To filter the records shown in the dynamic tree view component, enter custom filter logic.
    
    For example, enter Status = 'Active' to show only the records in the Active state.
6. Choose whether to show percentage fields as a progress bar instead of a numeric value.
7. In Parent Object Lookup Field, enter the API name of the lookup field on this object that references the parent object.
8. In the Object Column Field Set and Object Info Field Set fields, enter the API names of the field sets that you created for this object.
9. Choose whether to show column headers for this object’s fields in the dynamic tree view component.
10. Enter the API names of the fields that you want to use for filtering or sorting records in the component, and define the sort order for the records shown.
11. Save your changes.
12. For each object that you want to show in the dynamic tree view component, create a similar configuration.

Next, create a dynamic tree view component configuration that references the object configurations that you created.

#### See Also

- [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US)