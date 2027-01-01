---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1658bff901e36c3250f42ab68164f9806f60065bb5ebaec4b9adcc93c905e8cd
title: Custom Scripts for Managed Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_custom_scripts_managed_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_custom_scripts_managed_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6632de0b84e5b5fb6852569e2ae91f4df8fa3f726d6ad0402e0df1b3caff63c3
description: Find out more about the custom scripts you can use for Event Management workflows.
products:
  - Life Sciences
release: "264"
---
# Custom Scripts for Managed Events

Find out more about the custom scripts you can use for Event Management workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Use Scripts with Managed Event

Register checklist and validation scripts separately, even when they evaluate the same readiness rule. Assign them to the Managed Event workflow object in the appropriate checklist and validation fields. Registering a script alone doesn't activate it for the workflow. Because the assignment is to the workflow object, include conditions in your script when a rule should apply only to particular actions, record types or event types.

Before changing an existing assignment, review the scripts already assigned to that object. Preserve required checks when incorporating a new rule; replacing an assignment can remove the existing script's behavior.

After updating the script source, refresh the custom script . Verify the expected result in Lightning desktop and on every Life Sciences Cloud mobile mode that your implementation supports. Make the script's required fields and data available to the intended user and, for offline use, on the device.

For more information, see [Assign Custom Scripts to Life Sciences Workflow Objects](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_assign_custom_scripts.htm&release=264.0.0&type=5 "To enforce business rules throughout a Life Sciences workflow, assign the validation scripts and checklists that apply to each stage object.") and [Best Practices for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_best_practices.htm&release=264.0.0&type=5 "Follow these best practices when you create custom scripts for Life Sciences Customer Engagement.").

## Example Script: Require an Event Location Before Submission

This sample checks EventLocationId before a Managed Event Update Record action changes status to Pending Approval. It uses the exact stored status value. Make sure you use the value of your configured status.

The rule as written doesn't filter by record type. When assigned to the Managed Event workflow object, it applies to actions with this Status destination across that object's workflows. Use it in the example sandbox first. If only some event types require a location, include the appropriate event-type or record-type condition in your production rule.

Create a checklist script and a validation script using the following custom script source. The same rule is used in both so that the checklist and blocking behavior agree. Follow the Life Sciences custom script authoring format; this source runs in the custom script run-time, rather than as a visual record page component.

```javascript
(() => {
    try {
        const field = String(env.getOption('fieldName') || '')
            .split('.').pop().toLowerCase();
        const destination = env.getOption('toStatus');

        if (field !== 'status' || destination !== 'Pending Approval') {
            return [];
        }

        if (typeof enableAccessErrors === 'function') {
            enableAccessErrors();
        }

        const location = record.stringValue('EventLocationId');
        const value = location == null ? '' : String(location).trim();
        const present = value !== '' && value.toLowerCase() !== 'null';

        return [{
            title: present
                ? 'Event location is complete.'
                : 'Choose an event location before submitting for approval.',
            status: present ? 'success' : 'error',
            isValid: present
        }];
    } catch (error) {
        return [{
            title: 'The event location could not be checked. Verify field access and refresh or synchronize the event before trying again.',
            status: 'error',
            isValid: false
        }];
    }
})();
```

Register one script as Event Location Checklist, with type Checklist, and the other as Event Location Validation, with type Validation. Use the deployed component name for each registration. Assign both to the Managed Event workflow object in their corresponding script fields.

If scripts are already assigned to managed events, incorporate this rule into those scripts while preserving existing rules. Don't replace an existing assignment without reviewing its behavior.

Give users access to EventLocationId and ensure the field is available to the supported mobile configuration. After you update the source, refresh the custom script record.

 
| Test | Expected result |
| --- | --- |
| Open Submit for Approval's checklist without a location | The checklist asks the user to choose a location. |
| Run Submit for Approval without a location | Validation blocks the action; the event remains in its prior status. |
| Populate the location, reopen the checklist and submit it | The checklist reports success and the action can proceed, subject to other checks. |
| Run an action that doesn't change the status to Pending Approval | This rule returns no result and doesn't block that action. |
| The location field can't be read | The rule reports that it couldn't verify the field; it doesn't treat an unreadable field as passing. |

Test the configured scripts in Lightning desktop and in each Life Sciences Cloud mobile mode you intend to support. A successful JavaScript check alone doesn't prove run-time field access, script assignment or offline synchronization behavior.

The rule applies when the workflow action runs. It doesn't create a server validation for direct API, import or Experience Cloud field updates. Implement equivalent server enforcement where those write paths require it.