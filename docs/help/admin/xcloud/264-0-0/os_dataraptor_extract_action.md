---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08dff414d9be3d8388d27a1dde42d72a1a107aba0d6031ce3ae1e8306960f6d
title: Omnistudio Data Mapper Extract Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_extract_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb341f3c962323f2de6488d6fc61a4c93c5bd5fba128bf706fd8999ed0cc9322
description: For the managed package runtime, invoke a Data Mapper Extract to retrieve data from one or more related Salesforce objects. You can also use formulas and complex field mappings.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Extract Action (Managed Package)

For the managed package runtime, invoke a Data Mapper Extract to retrieve data from one or more related Salesforce objects. You can also use formulas and complex field mappings.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For a non-LWC Omniscript, you must create the Data Mapper Extract to be called before creating the Data Mapper Extract Action. For an LWC Omniscript, if the Data Mapper Extract doesn't already exist, you can create it by clicking **Create New Data Mapper** immediately after dragging the Data Mapper Extract Action into the Omniscript structure panel.

1. Drag the Data Mapper Extract Action into the Omniscript's structure panel.
2. To select the Data Mapper Extract to be called, click in the **Data Mapper Interface** field and select from the list. You can type in the field to filter the list.
3. Provide any input parameters the Data Mapper Extract requires. Each **Data Source** field must match a Data Mapper Extract input parameter. Each **Filter Value** must match values in the sObject field to which the input parameter refers.
4. Use the Response Transformations properties to trim or rename the output JSON. See [Manipulate JSON with the Send/Response Transformations Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties.htm&release=264.0.0&type=5 "For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.").

- **[Omnistudio Data Mapper Extract Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Integration Procedure Action Properties.