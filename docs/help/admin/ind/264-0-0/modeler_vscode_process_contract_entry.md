---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba982f96a92eba397a4f2a06cfb343dc10a1054b22df543a5ff544718bfc07b
title: Entry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fd798c19f866bff1c559fbc74cc4dd053182580b713fc41ebe9075fc673b1ef
description: Use the Entry element to define a set of Process Context Declarations, a set of parameters passed to a process, and data sources. The Entry element also defines a set of actions (Entry Actions) during the initialization of a process.
products:
  - Consumer Goods
release: "264"
---
# Entry

Use the Entry element to define a set of Process Context Declarations, a set of parameters passed to a process, and data sources. The Entry element also defines a set of actions (Entry Actions) during the initialization of a process.

- **[ProcessContext](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_processcontext.htm&release=264.0.0&type=5)**  
    Declare process variables by using the ProcessContext element.
- **[EntryActions](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_entryactions.htm&release=264.0.0&type=5)**  
    Define actions during the initialization of a process by using the EntryActions element. EntryActions preload data for the process and prepare the process for execution. Entry Actions are run after the variable declarations (via the ProcessContext) and before the process execution.