---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b709c147f0293c218dadfd19d335772fd5e7b32405c2fb81afe169c1b767485b
title: Display Object Modeling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_display_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_display_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 601f0298f5b88ef8b52ca1a5829f3a47a35120b4730c44a7412804d2393c0112
description: Review the prerequisites before you model a custom cockpit card.
products:
  - Consumer Goods
release: "264"
---
# Display Object Modeling

Review the prerequisites before you model a custom cockpit card.

The contractSnippets folder in your Modeler workspace contains code snippets that you can use for modeling.

## Prerequisites

To model contracts in VS Code based Modeler, you must:

- Connect to the Salesforce org that contains the Display object from your Visual Studio (VS) Code based Modeler and launch the simulation app.
- Review the Display database table and verify that the Display table is available and the demo data is synced to the mobile database. Here’s a sample SQL Query you can run in VS Code based Modeler to review the Display database table:
    
    ```
    
    SELECT
      NAME, DESCRIPTION__c, Competitor_Display__c, Sales_Org__c
    FROM
      DISPLAY__c
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
    
    Note
    
    You can install an extension in VS Code to access the SQLite database. For example, [SQLite Extension](https://github.com/AlexCovizzi/vscode-sqlite).
    
    In addition to the fields defined in the MobilityRelevant field set, the table contains other standard fields, such as \_syncStatus and isDeleted. The sync engine uses these fields and automatically syncs them. You can ignore these fields for this exercise.
- Configure the `sfConsumerKey` value in the config.json file at $workspace/appl/build/config.
- Ensure that you’re familiar with the component structure of Modeler objects and files.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_tip.png)
    
    Tip You can use a folder called contract snippets which holds some code snippets.

- **[Add Display Module and List Object](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_display_module.htm&release=264.0.0&type=5)**  
    Create the Display module and add the resources related to the Display functionality to the module, such as list object, data source, and processes.
- **[Create the Display Cockpit Card](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_display_cockpit_card.htm&release=264.0.0&type=5)**  
    Add a simple empty cockpit card to the Your Day cockpit. This cockpit card forms the base card. You can model additional functionalities on this cockpit card
- **[Define the Display Card Process](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_define_display_card_process.htm&release=264.0.0&type=5)**  
    Define the process flows such as, how to load and store data, call functions and processes, and input validation within the app
- **[Add a Counter to the Display List](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_modeling_add_counter_to_list.htm&release=264.0.0&type=5)**  
    Add a counter to show the number of display records that are visible on the card and the total number of display records.
- **[Configure the Number of Visible Records in a List](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_modeling_add_counter_number_of_shown_records.htm&release=264.0.0&type=5)**  
    Limit the number of visible list items to show and sort the items in alphabetical order on the card.
- **[Add Expand and Collapse Settings on the Display Card](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_expand_collapse_setting_on_display_card.htm&release=264.0.0&type=5)**  
    Add user interactions to the Display cockpit card. Make the Display card collapsible and store the collapsed state.
- **[Indicate Competitor Displays](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_indicate_competitor_display.htm&release=264.0.0&type=5)**  
    Configure the Display card to indicate competitor displays with an icon.
- **[Configure Device Mode in Simulator App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_configure_device_mode_in_simulator.htm&release=264.0.0&type=5)**  
    The CG Cloud offline mobile app is supported on different models of mobile devices and tablets. In the simulator app, you can select a mobile device type and test how the CG Cloud offline mobile app renders on the device.