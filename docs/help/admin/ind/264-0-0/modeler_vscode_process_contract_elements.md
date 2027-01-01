---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805181baf34f1d23e69953418182890a108d5634d2bfdf9a95563c34bc4b5125
title: Process Contract Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04db7c010fbbdf921ef5d61f302f8bc9f271b8d0b179bb512d1aa5d3fa367cf4
description: Know the purpose and structure of each element in a process contract.
products:
  - Consumer Goods
release: "264"
---
# Process Contract Elements

Know the purpose and structure of each element in a process contract.

- **[Process](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_process.htm&release=264.0.0&type=5)**  
    Each process contract has the Process root element and two key node elements — Entry and Body. The process element acts as a parent container for all nodes and defines the attributes that identify the properties of a process.
- **[Entry](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_entry.htm&release=264.0.0&type=5)**  
    Use the Entry element to define a set of Process Context Declarations, a set of parameters passed to a process, and data sources. The Entry element also defines a set of actions (Entry Actions) during the initialization of a process.
- **[Body](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_body.htm&release=264.0.0&type=5)**  
    The Body element defines a set of process actions that determine the execution flow of a process.
- **[Exit Handlers](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_exithandlers.htm&release=264.0.0&type=5)**  
    Use an exit handler to validate a business object before it’s returned from a subprocess (child process) to a calling process (parent process). An exit handler appears at the end of a process contract or as a subelement of the View action and is used with actions of the View and Process action types.
- **[External Events](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_externalevents.htm&release=264.0.0&type=5)**  
    External events originate outside the Consumer Goods Cloud mobile app's user interface, such as barcode scans or app-to-app integration via deep links.