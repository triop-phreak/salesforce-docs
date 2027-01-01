---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aedd9103ac5c832885810d1a110a1b747499392b3449f0f20a7db029a43a3e94
title: Configure an Omnistudio Data Mapper Data Source on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_a_dataraptor_data_source_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_dataraptor_data_source_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ea20a715c5f7fcf5a6301e2adf51e787f729976ea83ef3135e8ac6c21b79500
description: For the managed package runtime, configure a Data Mapper data source to fetch data from a Data Mapper Extract. Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data.
products:
  - Omnistudio
release: "264"
---
# Configure an Omnistudio Data Mapper Data Source on a Flexcard (Managed Package)

For the managed package runtime, configure a Data Mapper data source to fetch data from a Data Mapper Extract. Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Data Mapper Overview](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptors.htm&release=264.0.0&type=5 "For the managed package runtime, a Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data. There are four types of Data Mapper: Turbo Extract, Extract, Transform, and Load.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

For optimal flexibility and easier implementation, use an Integration Procedure as a data source to execute multiple actions in a single server call. See [Configure an Integration Procedure Data Source on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_integration_procedure_data_source_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure a data source to use a Vlocity Integration Procedure to execute multiple actions in a single server call. For example, as a Systems Admin, you want your customer service reps to view the weather forecast of policy holders when on a call. You can use an Integration Procedure with an Omnistudio Data Mapper Extract that returns an account's ZIP code, and a REST API call that uses the ZIP code to get the current forecast for the Account's region.").

Before You Begin

- Create a Data Mapper Extract that has an input parameter that corresponds to the Flexcard's ContextId, such as `AccountId`. See [Create an Omnistudio Data Mapper Extract (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_extract.htm&release=264.0.0&type=5 "For the managed package runtime, to create a Data Mapper Extract, specify its name, input and output types, and permissions.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Depending on the Flexcard design, a Data Mapper Extract data source must return a single object record or a list of object records. For example, the [Append Record](https://help.salesforce.com/s/articleView?id=xcloud.os_append_a_record_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, reduce the time to render a large list of records using the Append Record action. Instead of using the Update Datasource action to update a record, which renders the whole card again, use Append Record to add additional data tp the end of the record.") Card action requires a single record, while the [Update Datasource](https://help.salesforce.com/s/articleView?id=xcloud.os_update_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, with a Card Action, create an action that changes the data source, or updates parameters of an existing data source. For example, create an action that updates the pagination limits on a list of returned records.") Card action requires a list of records.

1. To configure the data source when [creating a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience."), navigate to the **Select Data Source Type** step, select **Data Mapper**, and click **Next**.
2. To configure the data source from the SetUp Panel in the Flexcard Designer, click **Setup**, and select **Data Mapper** from the **Data Source Type** dropdown.
3. Click into the **Interface Name** field, and select the Data Mapper Extract you created.
4. To pass values from the Flexcard to the Data Mapper's input parameters, click **\+ Add New** next to **Input Map**.
    
    **Pass the ContextId**
    
    For example, to use the **recordId** [context variable](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.") to dynamically pass the ContextId of the Flexcard to the Data Mapper:
    
    1. In the **Key** field of the **Input Map**, enter the Data Mapper's input parameter that corresponds to the ContextId, such as `AccountId`.
    2. In the **Value** field of the **Input Map**, enter `{recordId}` as the value.
5. (Optional) To configure other options common among all data sources, see [Flexcards Data Source Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_data_source_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Flexcard Data Source properties are configurable for each data source type in the Setup panel of the Flexcard Designer. Retrieve data from a Salesforce object or an external database.").
6. To test data source settings, add test variables that the query can use to return live data, see [Test Data Source Settings on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_data_source_settings_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, preview a Flexcard with real data by adding test values to runtime variables. The variables populate the dynamic fields in a data source, such as a contextId from an Omnistudio Data Mapper that gets data from an Account.").

What’s next: Add elements to the Flexcard. See [Add Elements to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add data fields, states, actions, and other elements to your Flexcard. Style an element and configure its properties in the Flexcard Designer.").