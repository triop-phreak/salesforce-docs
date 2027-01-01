---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ce6f0643aea84c6b6da52469a3e5d1b7e057557062b8208a7400fbc4168888e
title: List Object Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_list_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b266ad187d27a5c8a3d5928859cd8fded522c92c012431923a18b3ade487e013
description: List objects are containers for list items used in the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# List Object Contracts

List objects are containers for list items used in the Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

List objects themselves aren’t visible entities in the app's user interface. However, the list items that the list object defines are visible. Use the `sf modeler workspace add` command and follow the instructions in the guided setup to create a list object contract for a new or existing business object, or a module. When you create a list object by using this guided setup, the corresponding list item and the DoValidateAsync, loadAsync, and SaveAsync methods are created automatically for the list object. For more information, see Create Resources Easily Using the Add Workspace Command.

## Reference a List Object in a Business Object

If the business object-dependent list information needs to be available as soon as a business object is loaded, reference the list object in a business object under <ListObject>. For example, if you select a customer in the master section of a page, preload its dependent address list objects so that if the user taps the Address tab, all addresses for the customer are immediately shown. You can also show a list object's list items even if a corresponding business object hasn’t been loaded. This means that you can access the simple properties of the list items without the overhead of loading an entire business object. If necessary, you can load the business object when a list item is selected.

- **[List Object Contract Definition](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_definition.htm&release=264.0.0&type=5)**  
    Know about the elements and attributes that you can use to define a List Object contract.
- **[Define Advanced Search](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contract_advanced_search.htm&release=264.0.0&type=5)**  
    The AdvancedSearch feature helps you filter your search based on certain criteria. You can define the advanced search capability in the ListObject contract by defining the searchable property on a grouped list.
- **[Paging](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_paging.htm&release=264.0.0&type=5)**  
    Use the paging feature to load data from the database to the memory on a page-by-page basis. You can use paging when there is a large amount of data to load in a list. After the first set of data loads, you can work on the user interface and then scroll to the end of the loaded list when the next set of records loads from the database.
- **[List Item](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts_list_item.htm&release=264.0.0&type=5)**  
    List items are visible entities in a list in the app's user interface. You can edit and save the values of a list item by using the methods provided by its respective list object.