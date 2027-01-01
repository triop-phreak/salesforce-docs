---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0f933c97a5532b946d2037bfc1ff9af8bb6286d5117b143a1424520e6db5a52
title: Automatic State Model Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_automatic_state_model_transitions_182521.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_automatic_state_model_transitions_182521.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d242ec0c93455530d27fb9554d031bc412b1550abfc2d9fc54498b9f11071cab
description: In Spring '20 and later releases, you can automate state transitions in your State Model. This makes manually clicking on a state to advance to it unnecessary, although it's still an option.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Automatic State Model Transitions

In Spring '20 and later releases, you can automate state transitions in your State Model. This makes manually clicking on a state to advance to it unnecessary, although it's still an option.

For example, if you are using the Report Card State Model, you can schedule the Completed to Passed transition so that grade notifications are sent to all students at a specific time.

You can invoke the automated transition from an OmniScript, an Integration Procedure, a Vlocity Card, an Apex class, and so on. Note that you don't invoke the automation from within the State Model itself. The State Model user interface operates on individual base object records, while the automation operates on multiple records at once.

For example, to invoke the Completed to Passed transition in the Report Card State Model from an OmniScript or Integration Procedure, set the following properties in a Remote Action:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150800e30">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150800e35">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e30 ">
            <p style="margin-bottom:0;">Remote Class</p>
          </td>
          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e35 ">
            <p style="margin-bottom:0;">InsScheduledAutomatedTransitionService</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e30 ">
            <p style="margin-bottom:0;">Remote Method</p>
          </td>
          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e35 ">
            <p style="margin-bottom:0;">scheduleAutomatedTransition</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e30 ">
            <p style="margin-bottom:0;">Send JSON Path</p>
          </td>
          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d150800e35 ">
            <p style="margin-bottom:0;">RAInput</p>
          </td>
        </tr>
      </tbody>
    </table>

Provide input to the Remote Action in the following format:

```
{
    "RAInput": {
        "objectName": "vlocity_ins__Report_Card__c",
        "fieldName": "vlocity_ins__States__c",
        "fromState": "Completed",
        "toState": "Passed",
        "typeName": "vlocity_ins__Type__c",
        "typeValue": "Student",
        "schedule": {
            "pattern": "WEEKLY",
            "dayOfTheWeek": "FRI",
            "startTime": "14:00"
        }
    }
}
```

These input values specify that grade notifications are sent on Friday at 2 pm.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

The input in this topic uses the namespace `vlocity_ins` for custom objects and fields. If your org has a different namespace, `vlocity_cmt` or `vlocity_ps`, use that instead.

If a State Model has a **Type Field Name** and a **Type Field Value**, you must specify `typeName` and `typeValue` parameters when invoking an automated transition. This prevents state transitions in base object records of the wrong type from occurring.