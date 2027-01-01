---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b80b6add4b33404135c85ea380d798032811fa36e7e6045f40697fa983dd86f
title: Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d5b232d2d5c2b050a30d02f2bcbfc2ab25d1574201cadf5973dcfde1d9ed5ac
description: For the managed package runtime, the following diagram shows the relationship between an Omniscript and an Integration Procedure that it calls.
products:
  - Omnistudio
release: "264"
---
# Integration Procedures (Managed Package)

For the managed package runtime, the following diagram shows the relationship between an Omniscript and an Integration Procedure that it calls.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Vlocity Integration Procedures are declarative, server-side processes that execute multiple actions in a single server call. Integration procedures can read and write data from Salesforce and from external systems (using REST calls) and can call Apex code. An Integration Procedure can be called from an Omniscript, an API, or an Apex method, and can be a data source for a Card or Flexcard.

Integration Procedures are optimal when you need to access and transform data from third-party sources and no user interaction is required, and moving the workload from client to server is desirable.

Integration Procedures can do some things that Omniscripts can't, the most important of which is list processing with Loop Blocks and List Merge Actions. Integration Procedures can perform more data processing steps than Omnistudio Data Mappers can, and they're more flexible than Calculation Procedures.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip

You can watch a [video](https://salesforce.vidyard.com/watch/tRakXmYixa53N6euv4Y98q) that shows how to create an Integration Procedure.

![An OmniScript calls an Integration Procedure. The Integration Procedure calls these in order: a DataRaptor Transform to reformat the input data, an HTTP Action to get data from an external service, another DataRaptor Transform to reformat the external data, and a DataRaptor Load to save the data to Salesforce. Then the Integration Procedure sends an email and returns data to the OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ip_flow.png)

- **[Set Integration Procedures to Use Managed Package Runtime and Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_ips_use_managed_package_runtime_rollbackipchanges.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when the Managed Package Runtime setting and Omnistudio permission set licenses are enabled, Integration Procedures use processes on the Salesforce platform. To have them use the Apex processes in the managed package runtime and custom objects, set RollbackIPChanges to true. Each setting applies to all instances of the respective Data Mapper or Integration Procedure component.
- **[Create an Integration Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_integration_procedure.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to create an Integration Procedure, you must name it, configure it, define its logic, and preview how it runs. You can also view debugging information and set options that apply only to previews.
- **[Access Integration Procedure Data JSON with Merge Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_access_integration_procedure_data_json_with_merge_fields.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable Integration Procedure elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is `"FirstName": "John"`, then the merge field `%FirstName%` returns `John`.
- **[Group Integration Procedure Steps Using Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_group_integration_procedure_steps_using_blocks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in an Integration Procedure, you can run a group of related steps as a unit inside a block to execute them conditionally, cache them, repeat them for each item in a list, or return an error if they fail.
- **[Define Execution Logic Using Conditional Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_define_execution_logic_using_conditional_blocks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.
- **[Enhance Performance Using Cache Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enhance_performance_using_cache_blocks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, using a cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance. Use Cache Blocks if some parts of the Integration Procedure update data, or if you need different cached data to expire at different times. For example, current weather data changes more frequently than user session data.
- **[Process Arrays Using Loop Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_process_arrays_using_loop_blocks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Loop Block iterates over the items in a data array, enabling the Actions within it to repeat for each item. For example, in ​Salesforce Industries Communications, Media, and Energy, without a Loop Block, adding four products to a cart would require running four separate Remote Actions. But one Remote Action within a Loop Block can add all four products.
- **[Handle Errors Using Try-Catch Blocks (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_handle_errors_using_try_catch_blocks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Try-Catch Block lets you "try" running the steps inside it and then "catch" the error if a step fails.
- **[Integration Procedure Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_actions.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to compose an Integration Procedure, you add actions that run sequentially. These actions can set data values, perform functions, call Omnistudio Data Mappers, invoke Apex classes, send emails, invoke REST endpoints, run other Integration Procedures, and more.
- **[Integration Procedure Best Practices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_best_practices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to maximize the benefits of Integration Procedures, follow the best practices whenever possible.
- **[Cache for Omnistudio Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Integration Procedures. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in Integration Procedure designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.
- **[Error Handling in Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_error_handling_in_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can configure the conditions for success or failure of an Integration Procedure action or group of actions. You can also configure error logging.
- **[Environment Variables in Omnistudio Data Mappers and Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_environment_variables_in_dataraptors_and_integration_procedures_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can use environment variables to define Default Values and Filter Values, and in Formulas.
- **[External Objects in Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_external_objects_in_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Integration Procedures support Salesforce External Objects. The external data can come from any source that can be accessed using a REST endpoint. The returned data can be rendered as JSON or XML.
- **[Test Procedures: Integration Procedures for Unit Testing (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_proceduresintegration_procedures_for_unit_testing.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure that performs a unit test is a _Test Procedure_. You can use a Test Procedure to unit test almost anything an Integration Procedure can invoke, such as an Omnistudio Data Mapper, a Calculation Matrix, an Apex class, or another Integration Procedure.
- **[Integration Procedure Invocation (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can invoke Integration Procedures from other Omnistudio tools such as Omniscripts and Cards. You can also invoke Integration Procedures from Apex classes, batch jobs, REST APIs, or Salesforce flows.
- **[Settings for Long-Running Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_settings_for_long_running_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can use chainable and queueable chainable settings to avoid hitting Salesforce governor limits when invoking long-running Integration Procedures. You can also chain on one or more specific long-running steps.
- **[Continuation in Long-Running Calls (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_continuation_in_long_running_calls.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to support long-running calls, Salesforce provides Apex Continuations. If your Omniscript calls a long-running Integration Procedure or Apex class, you can enable continuation. If your Flexcard calls a long-running Integration Procedure that has an HTTP action or a Remote Action, you can enable continuation.
- **[Security for Omnistudio Data Mappers and Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.
- **[Add Integration Procedure Components to an Upgraded Org (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_integration_procedure_components_to_an_upgraded_org.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to use new components after upgrading an org, add Integration Procedure components to the Omniscript Element Type picklist. This article describes the process of adding components and provides a list of the added components by release.
- **[New Integration Procedure Components by Release (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_new_integration_procedure_components_by_release.htm&release=264.0.0&type=5)**  
    For the managed package runtime, new Integration Procedure components are listed by the release in which they were introduced, with links to the Release Notes.