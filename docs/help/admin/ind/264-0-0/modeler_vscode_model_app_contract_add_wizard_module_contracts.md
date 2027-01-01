---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec904f12c633b71e7a25cd292723a248e67109737138b989eac12cf8315a36b4
title: Creation of Custom Modules and Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_app_contract_add_wizard_module_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_add_wizard_module_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eb3174e8e155b61463c0adb55e54667027bee84b91180f123eedb7fc8e8b305
description: Create a custom module, or add an object, method, or user interface to an existing module for your project.
products:
  - Consumer Goods
release: "264"
---
# Creation of Custom Modules and Contracts

Create a custom module, or add an object, method, or user interface to an existing module for your project.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Create these resources by using the `sf modeler workspace add` command. A resource refers to the key Modeler objects — module, contract, or method.

- Module
- Business Object
- List Object
- Lookup Object
- Datasource
- Business Logic
    - Method
    - Async
    - Validation
- User Interface
- Process
    - Process
    - Process with user interface

The `sf modeler workspace add` command is a designed as a wizard - it contains interactive questions which require user input and provides the option to select objects or modules using arrow keys. Use the instructions in the command to create the resources required for your project. After the resources are set up in your module, you’re ready to start modeling the objects and methods for customization.

When you create a module by using the command, these sub folders are automatically created as containers to store the contracts required for the module:

- BO - Business object
- DS - Datasource
- PL - PrintLayout
- PR - Processes and UI
- TB - TempTable

Consider these points when you add resources using the `sf modeler workspace add` command:

- When you add a business object, list object or lookup object, the corresponding method files are created automatically.
- When you add custom resources, the system applies the ‘My’ naming convention automatically to the files. For example, `MyBoDisplay`. During the resource creation flow, do not enter ‘My’ in the name value.
- You can create only one resource at a time. For example, to add an object and a process to a module, first create the object by using the command. Then, run the command again and add a process contract for the new object. Alternatively, you can manually copy the desired resource template files from $workspace/contractSnippets to the sub folders in the module and configure the contracts. After a resource is added, the system lists all the new and modified files associated with that resource in the terminal or console. Use the multi-selection option in VS Code to open and view the new resource files.
- When you create a module using the command, these sub folders are automatically created as containers to store the contracts for the module:
    - BO - Business object
        - Lo - List object
        - Lu - Lookup object
    - DS - Datasource
    - PL - PrintLayout
    - PR - Processes and UI
    - TB - TempTable
- To add a userinterface contract to a module, ensure a process contract exists in the module. This process contract is used to add a `View` action referring to the new userinterface contract.

After running the `sf modeler workspace add` command, if your current Modeler workspace is out of date, a log message with the current and expected versions of the workspace may appear. To upgrade your workspace to the latest version of the Modeler CLI plugin, run `sf modeler workspace upgrade`.