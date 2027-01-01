---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3af1ccaa74cf220198b3e66cc878f663184a020182de69d15a80b40b5fc3a9a
title: Model Your App Using Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_app_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c32d6237447f3cb4e3a57195d23941fdb80423c757497d41b42c312ed96470
description: Contracts are objects that use XML to describe certain aspects of the app. Contracts act as device-independent, technology-independent, and form-factor-independent design documents that are converted into run-time objects to be used in the framework or the app.
products:
  - Consumer Goods
release: "264"
---
# Model Your App Using Contracts

Contracts are objects that use XML to describe certain aspects of the app. Contracts act as device-independent, technology-independent, and form-factor-independent design documents that are converted into run-time objects to be used in the framework or the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Design Contract Package

The Modeler Design Contract zip consists of core Salesforce design contracts for VS Code based Modeler. We ship the core contracts in all major releases and patch updates of Consumer Goods Cloud. You can download the design contracts from the Custom - Managed section of the Lightning App Builder.

## Types of Modules

In VS Code based Modeler, the core contracts are organized under modules. Standard and non standard are the two types of modules you can find in VSCode based Modeler.

A standard module contains these five sub folders:

- Business Objects — object contracts that group data and logic together.
- Data Source — contracts that abstract business objects from the database.
- Processes and UI — contracts used to create new UI.
- Print Layouts — contracts that define layout of the print layouts like page header and page footer. This defines how the printed report will look like.

These are classified as non standard modules:

- Application — It has multiple processes that support the login and dashboard screens. The login screen is displayed when the user executes the application on the simulated app UI. After the login is successful, the dashboard screen is displayed. The dashboard has icons for opening applications. To modify a dashboard, you must first check out the contract for its UI. Generally, an Application process has two contracts, one for the process itself, and one for the UI that it calls.
- Images — It contains all the images that are used in the Consumer Goods Cloud application. For more information on how to upload and customize images and icons, see Image Contracts.
- Locale — It contains contracts for different languages and each contract contains labels in specific languages. For more information on how to create a locale contract, see Locale Contracts.
- SharedWebData — It contains the Domain contract that defines the domains available in the Consumer Goods Cloud offline mobile app. A domain is a customized data type used for columns in a table, SimpleProperty in BusinessObjects, ListObjects, and Declarations in processes. For more information, see Domains Contract.

- **[Contract Naming Conventions](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_naming_convention.htm&release=264.0.0&type=5)**  
    When you create contracts, use the naming convention specified for the contract files.
- **[Creation of Custom Modules and Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_add_wizard_module_contracts.htm&release=264.0.0&type=5)**  
    Create a custom module, or add an object, method, or user interface to an existing module for your project.
- **[Configure Keyword Suggestions in Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_keyword_auto_completion.htm&release=264.0.0&type=5)**  
    Create or customize well-formed and accurate keywords in contracts by setting up the auto-completion feature in your VS Code based Modeler.
- **[Business Object Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_contracts.htm&release=264.0.0&type=5)**  
    Use a business object contract to show and control data from Salesforce by using custom business logic. You can create business objects by using the business object contract and datasource contract.
- **[BusinessObjectHelper Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_businessobjecthelper_contract.htm&release=264.0.0&type=5)**  
    Use the BoHelper contract in special functions that aren’t bound to an object and don’t require a dedicated data source. For example, to calculate the business between two cities.
- **[Business Logic Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_contract_parent.htm&release=264.0.0&type=5)**  
    Use business logic contracts to design the behavior of the Consumer Goods Cloud offline mobile app and its features. Business logic contract comprises JavaScript methods that you can use to define how to process and transform data, set access rules, set validations, and perform actions based on certain rules and requirements.
- **[Datasource Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_contract.htm&release=264.0.0&type=5)**  
    Use datasource contracts to access and manipulate data from an existing database.
- **[Domain Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_domain_contract.htm&release=264.0.0&type=5)**  
    A domain represents the data type used in the Consumer Goods Cloud offline mobile app. When you create a picklist in an org for use in the offline mobile app, create a domain representing this picklist in the Domain Contract. Configure the picklist mapping between the picklist and the Domain in the Salesforce org. The data types are transformed to domain records after the sync with the offline mobile app.
- **[External Files Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_files_contract_parent.htm&release=264.0.0&type=5)**  
    Use external file contracts to update the external libraries that are used in the Consumer Goods offline mobile app.
- **[Image Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_image_contract.htm&release=264.0.0&type=5)**  
    Brand your mobile app by using image contracts to add or replace images and icons.
- **[List Object Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_list_contracts.htm&release=264.0.0&type=5)**  
    List objects are containers for list items used in the Consumer Goods offline mobile app.
- **[Locale Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_locale_contract.htm&release=264.0.0&type=5)**  
    Bring your company brand to the Consumer Goods offline mobile app and make the app easier to use for your global workforce.
- **[PrintLayout V2 Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayoutv2_contract.htm&release=264.0.0&type=5)**  
    Customize the look and feel of reports and invoices, add logos and signatures, and preview the PDF print layout of your reports.
- **[Process Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract.htm&release=264.0.0&type=5)**  
    A Process Contract defines the sequence of actions carried out during the execution of business processes such as orders, promotions, and visits. These actions can be user actions or system actions on the Offline mobile app or can be other actions carried out in the background. Each business process has a unique process contract in XML format. A Process Contract instantiates objects, processes, and events and controls the UI.
- **[Plugin Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_plugin_contract_parent.htm&release=264.0.0&type=5)**  
    A plugin is a Javascript file that you can use to create special components such as a pricing engine for complex pricing.
- **[Temp Table Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_temp_table_contract.htm&release=264.0.0&type=5)**  
    Temp tables are like database tables, they exist on the database but have no counterpart on the backend and are never synced back. The temp tables support the same features as the regular tables, for example, indexes.
- **[UI Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract.htm&release=264.0.0&type=5)**  
    A UI contract describes the UI in different design layers, and each layer is defined by a UI pattern. A UI pattern describes the recurring features, layouts, and controller structures, such as adding sections to a page. Add features and UI controls like calendar, images, and tables to a section or area. Use a UI contract to customize the appearance and features of an application page. Define layouts, fields, menus items, and their data sources.