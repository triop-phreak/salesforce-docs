---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4535709ec2d4504e47259fad1f8a9e6b0e0262bc7952f4db356797886a467b4
title: startEndlessReplication(syncTimeInterval)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startendlessreplication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startendlessreplication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ca3fe4e4f6f8f609b6611fd72f2695056d55a4fd584457ce3804a00ef4a8c38
description: Starts periodic background replication.
products:
  - Consumer Goods
release: "264"
---
# **startEndlessReplication(syncTimeInterval)**

Starts periodic background replication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- Number of seconds between the automatic calls of the background sync.

## Returns

- None

## **Sample Code**

```
<Action actionType="LOGIC" name="EndlessReplicationAPI" call="Facade.startEndlessReplication">
    <Parameters>
        <Input name="seconds" value="ProcessContext::syncTimeIntervall"
       </Parameters>
            <TransitionTo action="ShowMainMenu" />
</Action>
```