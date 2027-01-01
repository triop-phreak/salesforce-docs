---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2e1ca7e51ae009b5bf7be7f392f93d5f751f4661927be5764ac0a243845e889
title: Facade.launchAgentForce()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_launchagentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_launchagentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cf0072114ef413b6483342964ad2e5be16abc11291fe054c83b4c3858ee0390
description: Sends specific context details to the agent dynamically during the Agentforce conversation in the Consumer Goods Cloud mobile app.
products:
  - Consumer Goods
release: "264"
---
# Facade.launchAgentForce()

Sends specific context details to the agent dynamically during the Agentforce conversation in the Consumer Goods Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Parameters

`payload`: The context data passed to the agent in JSON format.

The payload information includes these parameters:

- `objectAPIName`: Required. The API name of the Salesforce object serving as the context for the agent. For example, Visit.
- `attributes`: Required. A container for record-specific identifiers.
    - `recordId`: The unique ID of the record to be used as the context.

## Returns

The method returns a promise.