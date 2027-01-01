---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a1207d62805019ddedf4ce827b552af7889a69d756b70c1d9d67ec86eab73d
title: Create a Remote Action Apex Class Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_remote_action_apex_class_example_54383.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_remote_action_apex_class_example_54383.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10ed41004949b9235141980d8b35c9abbbe27aeeb46f5a4ee7e7ae3f59d9817f
description: This example Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.
products:
  - Omnistudio
release: "264"
---
# Create a Remote Action Apex Class Example

This example Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.

Importing Omnistudio for Managed Packages data packs into Omnistudio orgs is supported, and conversion is automatic. But importing Omnistudio data packs into Omnistudio for Managed Packages orgs isn't supported.

To build this example:

1. [Create the TestReserializeApex Class](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_testreserializeapex_class_54416.htm&release=264.0.0&type=5 "Before you can create the Integration Procedure example, you must create the TestReserializeApex Apex class that it calls.").
2. [Create the Integration Procedure with the Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_remote_action_54464.htm&release=264.0.0&type=5 "An Integration Procedure retrieves and reserializes the value of a name variable from the TestReserializeApex Apex class.").
3. [Test the Integration Procedure with the Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action_54613.htm&release=264.0.0&type=5 "After you have created the example Integration Procedure with the Remote Action, the final task is to test it.").

- **[Create the TestReserializeApex Class](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_testreserializeapex_class_54416.htm&release=264.0.0&type=5)**  
    Before you can create the Integration Procedure example, you must create the TestReserializeApex Apex class that it calls.
- **[Create the Integration Procedure with the Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_remote_action_54464.htm&release=264.0.0&type=5)**  
    An Integration Procedure retrieves and reserializes the value of a `name` variable from the TestReserializeApex Apex class.
- **[Test the Integration Procedure with the Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action_54613.htm&release=264.0.0&type=5)**  
    After you have created the example Integration Procedure with the Remote Action, the final task is to test it.