---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f15fadc268697c9dce1cf78e6fc0d7f890b287cddd0651bf05babce640363a5
title: Integration Procedure Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a522013777fc365c64cbc9dd4353ebbfb5ac2a3a7c041dc429872aeacc51c51f
description: For the managed package runtime, to compose an Integration Procedure, you add actions that run sequentially. These actions can set data values, perform functions, call Omnistudio Data Mappers, invoke Apex classes, send emails, invoke REST endpoints, run other Integration Procedures, and more.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Actions (Managed Package)

For the managed package runtime, to compose an Integration Procedure, you add actions that run sequentially. These actions can set data values, perform functions, call Omnistudio Data Mappers, invoke Apex classes, send emails, invoke REST endpoints, run other Integration Procedures, and more.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To add an action, drag it from the palette into the Structure panel, then configure its properties. You can edit, rename, move, and delete actions. You can also use blocks to group actions for conditional execution, caching, list processing, and error handling.

For details about specific Integration Procedure actions, see the topics for the actions.

- **[Common Integration Procedure Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_integration_procedure_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to compose an Integration Procedure, you add a sequence of actions. To configure an action, you set the action's properties. Standard properties that exist in most or all actions are listed here. All properties are of the String data type unless otherwise noted.
- **[Set Values for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Set Values action sets values in the data JSON of an Integration Procedure literally, using merge fields, or using formulas. This action has many uses. The example includes the most common uses.
- **[Assert Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_assert_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Assert Action compares the expected and actual results of a Test Procedure using an expression that evaluates to true or false. You can use environment variables in the Assert Conditional Formula to test performance.
- **[Batch Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_batch_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Batch Action runs a Vlocity Scheduled Job with a **Data Source Type** of **Data Input**, **Query**, **List Input**, or **No Input**. A Vlocity scheduled job calls either another Integration Procedure or a VlocityOpenInterface.
- **[Calculation Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Calculation Action invokes the specified calculation procedure and returns the results to the Integration Procedure.
- **[Chatter Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_chatter_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Chatter Action creates a Chatter post and sends it to a Chatter feed.
- **[Omnistudio Data Mapper Extract Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Data Mapper Extract Action calls the specified Data Mapper Extract to read data from Salesforce and returns it to the Integration Procedure.
- **[Omnistudio Data Mapper Post Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_post_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Data Mapper Post Action calls a Data Mapper Load (post) to write data to Salesforce.
- **[Omnistudio Data Mapper Transform Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Data Mapper Transform Action calls the specified Data Mapper Transform to execute transformations on the Data JSON and returns the transformed data.
- **[Omnistudio Data Mapper Turbo Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Data Mapper Turbo Action calls the specified Data Mapper Turbo Extract to read data from Salesforce and returns it to the Integration Procedure.
- **[DocuSign Envelope Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_docusign_envelope_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the DocuSign Envelope Action emails a set of documents for signing.
- **[Email Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_email_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Email Action sends the specified email. You can either specify all the email field values or use a Salesforce email template.
- **[HTTP Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_http_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the HTTP Action executes a REST call and returns its results to the Integration Procedure.
- **[Integration Procedure Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Integration Procedure Action runs a subordinate Integration Procedure.
- **[Intelligence Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_intelligence_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Intelligence Action provides input to and runs a Vlocity Intelligence Machine.
- **[List Merge Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_list_merge_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the List Merge Action merges multiple lists by matching values of specified list item JSON nodes. A basic merge matches node names exactly. An advanced merge matches nodes that have different names and/or reside at different levels in the incoming lists.
- **[Matrix Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_matrix_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Matrix Action calls a calculation matrix with specified inputs and returns the result to the Integration Procedure.
- **[OmniForm Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniform_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the OmniForm Action launches the specified OmniForm.
- **[Remote Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_remote_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Remote Action element calls the specified Apex class and method or the specified invocable action. You can also pass in invocation options and data. The Apex class must implement the VlocityOpenInterface2 or Callable interface.
- **[Response Action for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_response_action_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Response Action ends an Integration Procedure and returns data to the entity that called it. It can also add data to the data JSON or end conditionally. Response Actions are useful for debugging Integration Procedures.