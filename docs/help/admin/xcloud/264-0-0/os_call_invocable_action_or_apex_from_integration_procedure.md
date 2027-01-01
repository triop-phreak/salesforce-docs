---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb7fa6f51a49f57859305c301a404758f416f4b52b3d2a34f2022c0d60d62f1d
title: Call an Apex Class or an Invocable Action from an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_call_invocable_action_or_apex_from_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_call_invocable_action_or_apex_from_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e94de2990303166236571552936810bd331184884db323d8ab291b36bb41a12b
description: To call an Apex class and method, or an invocable action, use a Remote Action and pass in invocation options and data.
products:
  - Omnistudio
release: "264"
---
# Call an Apex Class or an Invocable Action from an Integration Procedure

To call an Apex class and method, or an invocable action, use a Remote Action and pass in invocation options and data.

If the data that a remote action returns isn't in `Map<String, Object>` format, sometimes an Integration Procedure or Omnistudio Data Mapper can’t process it. Because the returned data isn’t an sObject, you can't use it to update Product2 objects without reserializing. You can convert the data in one of these ways:

- In the remote action, under **Remote Options**, add a **Key** named `reserialize` with a Value of `true`.
- In a subsequent Set Values step, use the RESERIALIZE function on the remote action's output.
    
    For information about related functions such as DESERIALIZE and SERIALIZE, see the [Supported Data Mapper and Integration Procedure Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_functions.htm&release=264.0.0&type=5 "Use functions to evaluate and manipulate data in formulas for Omnistudio Data Mappers and Integration Procedures. For example, functions can perform conditional operations that take different actions depending on the values you pass them. They can invoke queries and other functions, and they can operate on numbers, dates and times, strings, lists and arrays, and JSON objects."). For information about reserializing map objects as inputs, see [Create a Remote Action Apex Class Example](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_remote_action_apex_class_example_54383.htm&release=264.0.0&type=5 "This example Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.").

An error message that begins with `Invalid conversion from runtime type String` often indicates a need to reserialize data.

Make sure that you include the ID in the SOQL query. That field is required because the Apex class retains the queries and serializes data according to what’s executed.

If you receive an error that says the Apex class can’t be loaded, add the Apex class namespace in the Remote Class field in the remote action like this: {yournamespace}.ApexClassName. For example, omnistudio.PrefillOrders where omnistudio is the namespace and PrefillOrders is the Apex class.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Users who use Remote Actions in Integration Procedures must have access to the object and record they're invoking through the action. If they receive an access error, they must be granted object and record access at the profile, permission set, or permission set group level.

To ensure that a Remote Action error causes a rollback if **Rollback on Error** is checked in the Procedure Configuration, set the `errorCode` in the class output map.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Community Plus users must log in before they can use an Integration Procedure Remote Action that sends emails.

- **[Create a Remote Action Example for an Invocable Action](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action_54126.htm&release=264.0.0&type=5)**  
    This example Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure as Additional Input.
- **[Create a Remote Action Example for an Invocable Action with an Input Key](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_remote_action_for_an_invocable_action_with_an_input_key_54225.htm&release=264.0.0&type=5)**  
    An Integration Procedure uses a Remote Action to call the emailSimple Invocable Action, which is present in every Salesforce org. Inputs to the Invocable Action are specified in the Integration Procedure in a Remote Option named InvocableInputKey.
- **[Create a Remote Action Apex Class Example](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_remote_action_apex_class_example_54383.htm&release=264.0.0&type=5)**  
    This example Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.