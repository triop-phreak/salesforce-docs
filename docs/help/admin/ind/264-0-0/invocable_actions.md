---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd704e432be544701d1467f87ec4702822284ad77a94a54c2af120ecf42965b
title: Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5cb482a5d6edf65b948f61e29a7f1588b29786b99e01634a440e228d9dd6015
description: You can invoke decision matrices and expression sets—the Business Rules Engine components—by using Apex or REST API.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invocable Actions

You can invoke decision matrices and expression sets—the Business Rules Engine components—by using Apex or REST API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

## REST API

- [Invoke decision tables by using REST API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/dt_actions_parent.htm)
- [Invoke decision matrices by using REST API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/actions_obj_decision_matrix.htm)
- [Invoke expression sets by using REST API](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/actions_obj_expression_set.htm)

## Apex Classes

To invoke expression set and decision matrix actions using Apex, use the Invocable namespace, which contains the required classes and methods. See [Invocable Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm).

To call expression sets that have a context definition, you must first hydrate the context definition and then use Context IDs that you use to hydrate context data in the payload. See [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important Apex runs in [system context](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_rules.htm), which overrides the user's current permissions. Ensure that you manage user permissions to prevent users without the necessary [permission sets](https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&release=264.0.0&type=5 "Review the level of access and permissions provided by the permission sets that are associated with Business Rules Engine permission set licenses. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your Industries solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.") from accessing expression sets and decision matrices.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example Invoking an expression set with Apex:

```
Invocable.Action action = Invocable.Action.createCustomAction('runExpressionSet', 'ESTest');
action.setInvocationParameter('v1', 20);
action.setInvocationParameter('v2', 2);
List<Invocable.Action.Result> results = action.invoke();
```

Invoking an expression set with context definitions with Apex:

```
Invocable.Action action = Invocable.Action.createCustomAction('runExpressionSet', 'ESTest');
        action.setInvocationParameter('v1', 20);
        action.setInvocationParameter('v2', 2);
        action.setInvocationParameter('PricingContextId', <HydratedContextId>);
        List<Invocable.Action.Result> results = action.invoke();
```

Invoking a decision matrix with Apex:

```
Invocable.Action action = Invocable.Action.createCustomAction('runDecisionMatrix', 'SampleMatrix);
action.setInvocationParameter('v1', 20);
action.setInvocationParameter('v2', 2);
List<Invocable.Action.Result> results = action.invoke();
```

Invoking a decision table with Apex:

```
Invocable.Action action = Invocable.Action.createCustomAction('decisionTableAction', 'TestDTAsset_Default');
List<Map<String, Object>> bulkInput = new List<Map<String, Object>>();
        for(Integer i = 0; i<2; i++)
        {
            Integer newInput1 = 101; 
            Integer newInput2 = 101;
            Map<String, Object> input = new Map<String, Object>();
            input.put('Price', newInput1); 
            input.put('Quantity', newInput2);  
            bulkInput.add(input);
        }
action.setInvocations(bulkInput);
List<Invocable.Action.Result> results = action.invoke();
system.debug(results);
```