---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9440fe73f2ab51b925e4cc6771077e684c593830512ebfedd5521e88f6f4ddd0
title: Triggers for Orchestrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_concepts_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1974becaefa70f5868742d9201e96a609695a16ad88743166c434f2d1612fa81
description: Create record-triggered orchestrations to respond to record changes that require user input or additional record updates. Specify whether to trigger the orchestration based on new and changed records of a specific object in the Start element. Use Flow Trigger Explorer to manage the order of record-triggered automations.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Triggers for Orchestrations

Create record-triggered orchestrations to respond to record changes that require user input or additional record updates. Specify whether to trigger the orchestration based on new and changed records of a specific object in the Start element. Use Flow Trigger Explorer to manage the order of record-triggered automations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

Autolaunched orchestrations don’t use triggers and need another mechanism to launch them, such as custom Apex classes or custom URLs.

In Flow Orchestration, the trigger occurs after a record is saved.