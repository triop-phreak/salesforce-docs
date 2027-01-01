---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17952e64eb568324c937cf1ec3259aee9cebecb14b2678700d1c0d29234d29c2
title: Integration Procedure Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_best_practices_54721.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_best_practices_54721.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14eff28e8016b06a8024ff740af7a36dec43d96ca8ae9ae795ae3b63dfe58550
description: To maximize the benefits of Integration Procedures, follow the best practices whenever possible.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Best Practices

To maximize the benefits of Integration Procedures, follow the best practices whenever possible.

- Use Integration Procedures for all data calls to Salesforce.
- To avoid SOQL limit errors, don't put too many data calls in the same Integration Procedure.
- To ensure data security and maintain compliance with Salesforce encryption access controls, always check that a user has the **View Encrypted Data** permission before displaying or processing decrypted values of encrypted fields.
- To maximize reuse and performance, use a modular approach to implement a small group of related functions in each Integration Procedure.
- Use a [Response Action for Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_response_action_for_integration_procedures_54655.htm&release=264.0.0&type=5 "The Response Action ends an Integration Procedure and returns data to the entity that called it. It can also add data to the data JSON or end conditionally. Response Actions are useful for debugging Integration Procedures.") to trim the data and only return what is needed. For specific trimming strategies, see [Manipulate JSON with the Send/Response Transformations Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties_22367.htm&release=264.0.0&type=5 "Specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.").
- To allow an Integration Procedure to exit early under appropriate conditions, use multiple Response Actions with different Execution Conditional Formulas.
- Use caching to store frequently accessed, infrequently updated data. See [Improving Data Mapper Performance with Caching](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_48057.htm&release=264.0.0&type=5 "Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Scale Cache in Omnistudio with standard runtime. Each serves a distinct purpose and comes with specific configuration considerations.").
- Avoid using an empty Loop Block in an Integration Procedure without any action elements inside it. Loop Blocks iterate over a data array and execute defined actions for each item. Without any action elements inside, the Loop Block performs no meaningful work and may indicate a design flaw. Additionally, unnecessary loops can negatively impact performance and maintainability of your Integration Procedures. To ensure efficiency and clarity, always include relevant action elements within the Loop Block.
- To run data operations asynchronously, call Integration Procedures using these settings:
    
    - Use Future — Use when the calling Omniscript or Integration Procedure doesn't need a response and completion time isn’t critical.
    - Invoke Mode: Fire and Forget — Use Invoke Mode instead of Use Future when the calling Omniscript must invoke the Integration Procedure immediately.
    - Invoke Mode: Non-Blocking — Use to run the Integration Procedure immediately while continuing the user interaction of the calling Omniscript. A response is returned when the Integration Procedure is complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note When an Omniscript invokes an Integration Procedure asynchronously, the Integration Procedure continues running if the user goes to the next step, but not if the user navigates away from the Omniscript.
    
    For more information about these settings, see [Common Action Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_action_element_properties_11090.htm&release=264.0.0&type=5 "Review information about Omniscript action element properties."), [Retrieve Data with an Integration Procedure in an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_12506.htm&release=264.0.0&type=5 "From an Omniscript, call an Integration Procedure to retrieve Salesforce data and external data. You can run multiple actions as a headless service (lacking a UI) through JavaScript or Apex Service."), and [Integration Procedure Action for Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_for_integration_procedures_53279.htm&release=264.0.0&type=5 "The Integration Procedure Action runs a subordinate Integration Procedure.").

To determine whether an Omnistudio Data Mapper or an Integration Procedure is best for your use case, see [When to Use Omnistudio Data Mappers and Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_or_integration_procedure_8166.htm&release=264.0.0&type=5 "Omnistudio Data Mappers read or write Salesforce SObject data or perform single-step data structure transformations. Omnistudio Integration Procedures can interact with many types of data, including REST APIs and Apex classes, and process it in multiple steps. For some use cases, a single Data Mapper is sufficient. Integration Procedures usually call one or more Data Mappers and are more flexible and powerful. Use these guidelines to help you determine which to build.").