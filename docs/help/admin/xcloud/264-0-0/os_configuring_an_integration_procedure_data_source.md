---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c92194470db9b8b12d2f63fbf3ba81dce5c17b832d73ab2c81d34cc807cd02
title: Configuring an Integration Procedure Data Source (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configuring_an_integration_procedure_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_an_integration_procedure_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fdc26d4755263dda28b3f426868a0b28d9e8553bda5850c3d2e329060ae9701
description: For the managed package runtime, configure a data source to use a Vlocity Integration Procedure to execute multiple actions in a single server call.
products:
  - Omnistudio
release: "264"
---
# Configuring an Integration Procedure Data Source (Managed Package)

For the managed package runtime, configure a data source to use a Vlocity Integration Procedure to execute multiple actions in a single server call.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

An Integration Procedure doesn’t support the following data sources:

- Salesforce Object Search Language (SOSL)
- Streaming API
- Off-Platform

1. On the Vlocity Cards tab, click **New** to configure a data source for a new card, or select an existing card to configure its data source.
2. In the Cards Designer, in the Layout or Cards pane, from the **Data Source** picklist, select **Integration Procedures**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_data_source_2.png)
3. Enter the **Name** of the Integration Procedure to use. To create an Integration Procedure, see [Create an Integration Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_integration_procedure.htm&release=264.0.0&type=5 "For the managed package runtime, to create an Integration Procedure, you must name it, configure it, define its logic, and preview how it runs. You can also view debugging information and set options that apply only to previews.").
4. Click **\+ Add Input Map Variable** to add one or more name-value pairs to pass to the Integration Procedure. To determine the name-value pair to pass to the Integration Procedure, in your Integration Procedure, view the **Element Value Map** on its SetValues action or the **Input Parameters** on its Preview tab.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_input_map.png)
    
    For example, to use the Page Parameters `{{params}}` [context variable](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, several variables are available across the framework to provide contexts to cards, data sources, flyouts, templates, and other components.") to dynamically set the ContextId of your layouts and cards:
    
    1. Open your Integration Procedure, click the Preview tab to view the **Input Parameters**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)
        
        Tip
        
        To quickly access the Integration Procedure, click the link icon next to the Integration Procedure name.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_link_icon.png)
    2. In the Data Source section of your card or layout, in the first field of the **Input Map**, enter the key of the **Input Parameter**, such as `AccountId`.
    3. In the second field of the **Input Map**, enter `{{params.id}}` as the value. Parameters passed to a page are stored in the `{{params}}` context variable for use anywhere in the Vlocity Cards framework. In this case, your card or layout inherits the Id of the record page it's on in order to dynamically populate the cards with that record's data.
5. Optionally, enter the values for the following:
    
    - **Options Map:** To pass additional parameters to the Integration Procedure, enter a name-value pair.
    - **Return JSON Path:** To drill down through the JSON data to pass a specific dataset to the cards, enter the JSON path. For example, enter Account.Cases to return data from the ‘Cases’ object only.
    - **OrderBy:** To change the order of the data returned, choose the data field by which to order the returned data.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        The **OrderBy** feature works with one array of objects. The feature does not work with multiple objects with or without internal arrays. For example, if you want to order by Case.Number, and have Account, Cases and Contact objects in the returned data, the **OrderBy** feature does not work.
    - **Reverse Order:** To reverse the order of the data returned, select **True** from the picklist.
    - **Timeout (ms):** To limit the time that the framework waits for the designated data source to return a response, set a timeout value in milliseconds.
        
        - Timeouts improve handling user interactions with long running processes. Setting an appropriate timeout value allows the application and users to react accordingly to long wait times.
    - **Interval (ms):** To continuously refresh the data and check for changes from the data source, set an interval value in milliseconds.
        
        - If changes are found, the layout or card component reloads. Setting an interval enables recursive updates of records.
6. In **Test Data Source Settings**, add a test variable that the query can use to return live data in the Preview pane. See [Testing Data Source Settings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_testing_data_source_settings.htm&release=264.0.0&type=5 "For the managed package runtime, add runtime variables to fetch and test your data source.").
7. To Use Dummy Data from an Integration Procedure:
    1. In a current or new Integration Procedure add a **Response Action** step.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_responseaction.png)
    2. Use one of two methods to add dummy JSON data:
        
        - For a small dataset:
            
            1. In the Properties tab, click **ADDITIONAL OUTPUT RESPONSE**.
            2. For each key/value pair, click the **Add Key/Value Pair** button and add your data.
                
                ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_additional_ouput_response.png)
        - For a large dataset:
            
            1. Click the **Edit as JSON** link at the top right of the Properties tab.
            2. In the **additionalOutput** node, enter your full JSON data as an object.
                
                ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_additionaloutput_node.png)
    3. (Optional) If the Integration Procedure has other data sources, to return only the dummy data, select the checkbox next to the **Return Only Additional Output** label.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_return_only.png)
    4. In the Card Designer, in the Layout or Cards pane, confirm that the Integration Procedure with the dummy data is chosen in the **Name** field.
    5. To view your dummy data, click the **View Data** button at the bottom of the Layout or Cards pane.