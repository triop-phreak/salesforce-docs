---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa1ef0af7fa18364cca6876dcbb2a6ac34af7bcedc73fb093831eb0e4180a964
title: EntryActions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_entryactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_entryactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a5f72dc9aba3bb98cbb8a0d37bd9005ae217109b58804af9b5e91c226cab3ab
description: Define actions during the initialization of a process by using the EntryActions element. EntryActions preload data for the process and prepare the process for execution. Entry Actions are run after the variable declarations (via the ProcessContext) and before the process execution.
products:
  - Consumer Goods
release: "264"
---
# EntryActions

Define actions during the initialization of a process by using the EntryActions element. EntryActions preload data for the process and prepare the process for execution. Entry Actions are run after the variable declarations (via the ProcessContext) and before the process execution.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Actions such as View, Navigation, and Process are not used as entry actions.

After the execution of all entry actions, the process defaultAction is run. See [Process](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_process.htm&release=264.0.0&type=5 "Each process contract has the Process root element and two key node elements — Entry and Body. The process element acts as a parent container for all nodes and defines the attributes that identify the properties of a process.").

## Structure of EntryActions:

```markup
<EntryActions>
    <Action name="LoadOrderCount" actionType="LOAD" type="LuOrderCount">
        <Return name="ProcessContext::LuOrderCount" />
    </Action>
</EntryActions>
```