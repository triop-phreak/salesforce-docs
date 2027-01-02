---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd867c09a5e5eaf96d6d0250136fab783fef8ce463325e5e328374cf3ec98842
title: TemplateRequirementEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/TemplateRequirementEvaluation.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/TemplateRequirementEvaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48e1b5bef55044802e5e889f538a022f9b7ed5707da52df7780019148db4da99
products:
  - CRM Analytics
---
# TemplateRequirementEvaluation

Use this node to evaluate template requirements in the org before the app is created.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "perform_readiness_checks",
  "label": "Performs Readiness Checks",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "readiness_check1": {
        "graphNodeType": {
          "name": "OrgPreferenceReadiness"
        },
        "parameters": {
          "name": "OrgPrefCheck",
          "preferenceNames": ["${Variables.preferenceToCheck1}", "${Variables.preferenceToCheck2}"]
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "template_requirement": {
        "graphNodeType": {
          "name": "TemplateRequirementEvaluation"
        },
        "parameters": {
          "condition": "${Readiness['OrgPrefCheck'][Variables.preferenceToCheck1]}",
          "expression": "${Readiness['OrgPrefCheck'][Variables.preferenceToCheck2] == Variables.expectedValue}",
          "successMessage": "Congratulations! The expected org preference [${Variables.preferenceToCheck2}] value matches!",
          "failMessage": "Expected preference [${Variables.preferenceToCheck2}] value does not match. Expected: ${Variables.expectedValue}, Actual: ${Readiness['OrgPrefCheck'][Variables.preferenceToCheck2]}"
        },
        "sources": ["readiness_check1"],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `expression` | (Required) A valid EL expression that must evaluate to either `true` or `false`.  The expression usually references readiness definition entries by name, but it can also reference variable values, rule constants, or supported template EL functions. |
| `successMessage` | (Optional) The message to return to the client when the requirement expression evaluates to `true`. EL expressions can be referenced to create dynamic messaging. |
| `failMessage` |	(Optional) The message to return to the client when the requirement expression evaluates to `false`. EL expressions can be referenced to create dynamic messaging. |
| `condition` |	(Optional) An EL expression, evaluated at runtime, that determines whether to run this template requirement evaluation task or not.

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

Nothing added to App Context.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)