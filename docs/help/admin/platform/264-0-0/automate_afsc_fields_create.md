---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 835c65af6aed4e03515713f519a3e18eacb19abf87080c7657e16d6e9dc54148
title: Create Custom Fields in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_fields_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb62374e37f62949c07218ec122bcd1f147cf86ed53dc223b1ac4f06339a7545
description: Create custom fields to collect information from users. You can create custom fields from the Fields page, a task, or the Form Builder.
products:
  - Cross Cloud
release: "264"
---
# Create Custom Fields in Regrello

Create custom fields to collect information from users. You can create custom fields from the Fields page, a task, or the Form Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26691e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26691e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26691e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26691e73 ">To manage fields in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26691e73 ">Admin role or Creator role</td>

          </tr>
        </tbody>
      </table>

## Create a Field from the Fields Page

Add a reusable custom field from the Fields tab so it's available across all blueprints.

1. In the navigation sidebar, click **Fields**.
2. Click **\+ Add field**.
3. Enter a unique name for the field.
4. Optionally, add helper text to give users guidance when they enter a value for the field.
5. Select a field type. For a list of available field types, see [Field Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_types.htm&release=264.0.0&type=5 "Review the field types available for collecting information in tasks in Regrello.").
6. Configure the field options based on the selected type and your needs.
    
    Regrello saves the field and makes it available to add to any blueprint or form.

## Create a Field from a Task

Create a custom field from within a task while editing a blueprint.

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, create a task by clicking **\+ Task or** or click the existing task where you want to add the field.
3. In the **Request information** section, click **\+ Add field or role**.
4. If the field you want isn't listed, click **\+ Add field** at the end of the list of fields.
5. Enter a unique name for the field.
6. Optionally, add helper text to give users guidance when they enter a value for the field.
7. Select a field type. For a list of available field types, see [Field Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_fields_types.htm&release=264.0.0&type=5 "Review the field types available for collecting information in tasks in Regrello.").
8. Configure the field settings based on the selected type and your needs.
    
    Regrello saves the field and makes it available to add to any blueprint or form.