---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71851cf86b5f8611201aa3bcd8ff70707a3a9e1e772a508db91131da8f01ade4
title: startBackgroundReplicaton()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startbackgroundreplication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startbackgroundreplication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 073a86ccf4b87b6654283e0dbec4b853b12fd4e39dabc3505e12c0cd3f298f58
description: Starts a full replication including both upload and download.
products:
  - Consumer Goods
release: "264"
---
# startBackgroundReplicaton()

Starts a full replication including both upload and download.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- None

## Returns

- None

## **Sample Code**

```
<Action actionType="LOGIC" name="ReplicationAPI"call="Facade.startBackgroundReplication">
   <TransitionTo action="ShowMainMenu" />
</Action>
```