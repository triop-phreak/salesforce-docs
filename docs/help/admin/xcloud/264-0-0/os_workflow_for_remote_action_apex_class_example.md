---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c6d768818c391f856a599c69e5740aea76511660b71429efc7fcd299c44a0d5
title: Workflow for Remote Action Apex Class Example (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_remote_action_apex_class_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_remote_action_apex_class_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6d17846184cc52c0e02ae512fa75924345f5e00a0a7d45b38f57536dd1bd8d7
description: For the managed package runtime, an Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.
products:
  - Omnistudio
release: "264"
---
# Workflow for Remote Action Apex Class Example (Managed Package)

For the managed package runtime, an Integration Procedure uses a Remote Action to call an Apex class and demonstrate how to reserialize data.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data packs of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uLU/rtQrsw3mbA9suPMrb3zPXtDHzrVo2IZMhLYFywnJnwQ).

Importing data packs from Omnistudio for Managed Packages into Omnistudio orgs is supported, and conversion is automatic. However, importing Omnistudio data packs into Omnistudio for Managed Packages orgs isn't supported.

To build this example:

1. [Create the TestReserializeApex Class (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_testreserializeapex_class.htm&release=264.0.0&type=5 "For the managed package runtime, before you can create the Integration Procedure example, you must create the TestReserializeApex Apex class that it calls.").
2. [Create the Integration Procedure with the Remote Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_remote_action.htm&release=264.0.0&type=5 "For the managed package runtime, an Integration Procedure retrieves and reserializes the value of a name variable from the TestReserializeApex Apex class.").
3. [Test the Integration Procedure with the Remote Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action.htm&release=264.0.0&type=5 "For the managed package runtime, after you have created the example Integration Procedure with the Remote Action, the final task is to test it.").

- **[Create the TestReserializeApex Class (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_testreserializeapex_class.htm&release=264.0.0&type=5)**  
    For the managed package runtime, before you can create the Integration Procedure example, you must create the TestReserializeApex Apex class that it calls.
- **[Create the Integration Procedure with the Remote Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_remote_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure retrieves and reserializes the value of a `name` variable from the TestReserializeApex Apex class.
- **[Test the Integration Procedure with the Remote Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you have created the example Integration Procedure with the Remote Action, the final task is to test it.