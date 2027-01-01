---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab403e6e2e5dae51234f6c1ae9198a23e0a21c553a2c94437baf55a0e54fd41b
title: Integration Procedure Action for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_integration_procedure_action_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba0157e0eab050a4a5400dd209f77a249023e808afa052cbf0e76d249c537bec
description: For the managed package runtime, the Integration Procedure Action runs a subordinate Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Integration Procedure Action for Integration Procedures (Managed Package)

For the managed package runtime, the Integration Procedure Action runs a subordinate Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To specify that the subordinate Integration Procedure runs asynchronously, as a [Salesforce future method](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm) (which can return no data to the calling Integration Procedure), select **Remote Options** and enter **useFuture:** as a key and **true** as its value. When you run the Integration Procedure, you can see the future call in the debug log. To pass in data as key/value pairs, use the **Additional Input** property.

- **[Integration Procedure Action Properties for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_action_properties_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, these properties are unique to or function in a unique manner in Integration Procedure Actions. The Integration Procedure Action runs a subordinate Integration Procedure.
- **[Workflow for Integration Procedure Action Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_integration_procedure_action_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, parent and child Integration Procedures transform a list of paired values into a list of keys and values.