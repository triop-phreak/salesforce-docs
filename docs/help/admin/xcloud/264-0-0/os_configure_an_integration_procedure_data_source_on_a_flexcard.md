---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a15a6fcf4d594e6fa56540c0cc4a02baeaa61d54dad91c9220bf411eacc6b8e5
title: Configure an Integration Procedure Data Source on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_an_integration_procedure_data_source_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_integration_procedure_data_source_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88163267cce6384f54dcfc74a530987970845c7bac6da34270d5afac03a0e577
description: For the managed package runtime, configure a data source to use a Vlocity Integration Procedure to execute multiple actions in a single server call. For example, as a Systems Admin, you want your customer service reps to view the weather forecast of policy holders when on a call. You can use an Integration Procedure with an Omnistudio Data Mapper Extract that returns an account's ZIP code, and a REST API call that uses the ZIP code to get the current forecast for the Account's region.
products:
  - Omnistudio
release: "264"
---
# Configure an Integration Procedure Data Source on a Flexcard (Managed Package)

For the managed package runtime, configure a data source to use a Vlocity Integration Procedure to execute multiple actions in a single server call. For example, as a Systems Admin, you want your customer service reps to view the weather forecast of policy holders when on a call. You can use an Integration Procedure with an Omnistudio Data Mapper Extract that returns an account's ZIP code, and a REST API call that uses the ZIP code to get the current forecast for the Account's region.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before you begin, create an Integration Procedure. See [Create an Integration Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_integration_procedure.htm&release=264.0.0&type=5 "For the managed package runtime, to create an Integration Procedure, you must name it, configure it, define its logic, and preview how it runs. You can also view debugging information and set options that apply only to previews.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Depending on the Flexcard design, an Integration Procedure data source must return a single object record or a list of object records. For example, the [Append Record](https://help.salesforce.com/s/articleView?id=xcloud.os_append_a_record_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, reduce the time to render a large list of records using the Append Record action. Instead of using the Update Datasource action to update a record, which renders the whole card again, use Append Record to add additional data tp the end of the record.") Card action requires a single record, while the [Update Datasource](https://help.salesforce.com/s/articleView?id=xcloud.os_update_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, with a Card Action, create an action that changes the data source, or updates parameters of an existing data source. For example, create an action that updates the pagination limits on a list of returned records.") Card action requires a list of records.

An Integration Procedure doesn’t support the following data sources:

- Salesforce Object Search Language (SOSL)
- Streaming API
- Off-Platform

1. To configure the data source when creating a Flexcard, navigate to the **Select Data Source Type** step, select **Integration Procedures**, and click **Next**.
2. To configure the data source from the SetUp Panel in the Flexcard Designer, click **Setup**, and select **Integration Procedures** from the **Data Source Type** dropdown.
3. Click into the **Name** field and select an Integration Procedure to use.
4. To pass a variable to the Integration Procedure, click **\+ Add New** next to **Input Map**.
    
    **Pass the ContextId**
    
    For example, to use the **recordId** context variable as a merge field to dynamically get the ContextId of a Flexcard:
    
    1. In a new tab, go to the Vlocity Integration Procedures tab, open the Integration Procedure selected from the **Name**, and click the Preview tab to view the _Input Parameters_.
    2. In the **Key** field of the **Input Map**, enter the variable representing the ContextId, such as `AccountId`.
    3. In the **Value** field of the **Input Map**, enter `{recordId}` as the value.
5. (Optional) Configure other options common among all data sources.
6. Test data source settings, add test variables that the query can use to return live data.
7. To add dummy data, perform the following tasks:
    
    1. In a current or new Integration Procedure add a **Response Action** step.
        
        ![Card IP DummyData ResponseAction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_responseaction.png)
    2. To add a small dataset:
        
        1. In the Properties tab, click **ADDITIONAL OUTPUT RESPONSE**.
        2. For each key/value pair, click the **Add Key/Value Pair** button and add your data.
            
            ![Card ­IP ­DummyData ­Additional ­Ouput ­Response](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_additional_ouput_response.png)
    3. To add a large dataset:
        
        1. Click the **Edit as JSON** link at the top right of the Properties tab.
        2. In the **additionalOutput** node, enter your full JSON data as an object.
            
            ![Card IP DummyData additionalOutput node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_additionaloutput_node.png)
    4. (Optional) If the Integration Procedure has other data sources, to return only the dummy data, select the checkbox next to the **Return Only Additional Output** label.
        
        ![Card ­IP ­DummyData ­return ­only](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_ip_dummydata_return_only.png)
    5. In your Flexcard's Setup panel, confirm that the Integration Procedure with the dummy data is chosen in the **Name** field.
    6. To view your dummy data, click **Save & Fetch**.

What’s next: Add elements to the Flexcard. See [Add Elements to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add data fields, states, actions, and other elements to your Flexcard. Style an element and configure its properties in the Flexcard Designer.").