---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a22261a9b663c6d49adf0d7044d59ae274eff6b9721f8c58f42660560d722bfc
title: Merge Variables for Life Sciences Workflow Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_action_merge_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_action_merge_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ada4887c6e270a2548829579f8a24a85c6ead14ca8b51b9076eefd7846576d7
description: The Life Sciences Update Record and Platform Event workflow actions support merge variables. Merge variables can set default values for target object fields and platform event parameters with data from the record on which a workflow path runs. Select the merge variable that matches the action configuration and the data that you want to use.
products:
  - Life Sciences
release: "264"
---
# Merge Variables for Life Sciences Workflow Actions

The Life Sciences Update Record and Platform Event workflow actions support merge variables. Merge variables can set default values for target object fields and platform event parameters with data from the record on which a workflow path runs. Select the merge variable that matches the action configuration and the data that you want to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Merge Variables Populate Default Values

The Update Record and Platform Event workflow actions support merge variables for default field values in the Target Object and Platform Event Parameters sections. Merge variables work differently for target objects and platform event parameters.

- Target Objects: Merge variables prefill fields on the target object when the action opens the window to update the record. Users can review and change the prefilled values before saving.
- Platform Event Parameters: Merge variables populate the selected platform event fields when an Update Record or Platform Event action publishes the event.

## Merge Variables for Target Objects

Use these supported merge variables to set default values for fields on target objects.

  
| Merge Variable | Description | Example |
| --- | --- | --- |
| $action.NewValue | Populates the value that the Update Record action assigns to the field that it updates. | If the action changes a status from Planned to Completed, then the value is `Completed`. |
| $action.OldValue | Populates the value of the field that the Update Record action updates before the action changes it. | If the action changes a status from Planned to Completed, then the value is `Planned`. |
| $record.FieldName | Populates a value from a field on the current record. | $record.Id populates the current record’s ID. |
| $record.Relationship.FieldName | Populates a value from a record that’s related to the current record. | $record.CreatedBy.Name populates the name of the user who created the record. |

## Merge Variables for Platform Event Parameters

Use these supported merge variables to set default values for platform event parameters.

  
| Merge Variable | Description | Example |
| --- | --- | --- |
| $record | Populates the entire current record as a JSON string. | None |
| $record.FieldName | Populates a value from a field on the current record. | $record.Id populates the current record’s ID. |

## Target Object Considerations

Keep these considerations in mind for merge variables in the Target Object section.

- You can add only fields that exist on the selected target object. For example, if a workflow path for the account object includes an action that opens a window to update a contact record, reference a field that exists on the contact object.
- Field and relationship API names are case-sensitive after the variable prefix, but the $record and $action prefixes aren't case-sensitive. Match the capitalization of each API name.
- For target objects, merge variables support relationships to a single object only. Merge variables don't support polymorphic relationships, which can point to more than one object.

## Platform Event Parameter Considerations

Keep these considerations in mind for merge variables in the Platform Event Parameters section.

- You can use only fields that are directly on the current record. Relationship paths aren't supported. If you use a relationship path, Salesforce doesn't populate the field.
- Map $record to a platform event field that's large enough to contain the entire JSON string, such as a long text area field.

#### See Also

- [Configure Life Sciences Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_actions.htm&release=264.0.0&type=5 "Before you configure a workflow path, create the actions that users can perform on an object. When you define the workflow path, you can assign these actions at each stage in the workflow.")