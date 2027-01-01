---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df334b2b35b383e11ca837cb47159e54c409ddafe14c65ce07fb60e63156e13b
title: Work with Service Assistant for IT Incident Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_srvs_astnt_incdnts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_srvs_astnt_incdnts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a85f55ab489406da0507806f22f0aadf16bdb762c1c646caf4e5212216f8ea0
description: Use Service Assistant to resolve incidents quickly with AI-generated, step-by-step service plans. These plans improve team collaboration by incorporating new information when the incident is updated. These plans use a built-in feedback loop to continuously improve over time.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Work with Service Assistant for IT Incident Resolution

Use Service Assistant to resolve incidents quickly with AI-generated, step-by-step service plans. These plans improve team collaboration by incorporating new information when the incident is updated. These plans use a built-in feedback loop to continuously improve over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

With Service Assistant, you can perform these tasks.

## Summarize the Incident

The Service Assistant automatically summarizes new incidents, giving fulfillers a quick overview. Fulfillers read this summary in the Service Assistant component and provide feedback to rate its helpfulness.

## Draft a Service Plan

Generate a step-by-step service plan to resolve an incident. The service plan organizes steps into logical stages, such as Gather Information, Work the Incident, and Resolve the Incident. This organization gives you clear guidance to execute each task and mark it as complete. Your progress is automatically saved. Collaborate with the team on incidents and regularly synchronize the plan to make sure all fulfillers see the latest progress and stay aligned.

## Redraft a Service Plan

Redraft a service plan when new critical information is added to an incident before any steps are marked as complete. Initiate a redraft to receive a revised plan based on the latest incident details. You can't access the previous version of the plan after a new plan is generated.

## Close a Service Plan

Close a service plan after completing all the steps. The closed plan becomes a read-only record. After closing the plan, provide feedback to rate its accuracy and helpfulness. Closing a plan doesn’t close the incident. Conversely, closing an incident doesn’t close the plan.

## Reopen the Closed Service Plan

Reopen a closed service plan to make it editable. Reopening a service plan allows your team to add new steps, make changes, or continue working on the plan if the incident requires further action.

## Manage Service Plan Errors and Notifications

- If the Service Assistant agent is deactivated in Setup, an error message prevents fulfillers from drafting or revising plans.
- If the incident is closed while a service plan is in progress, the fulfillers receive a notification that the incident is closed. The service plan remains in an active state on the incident.