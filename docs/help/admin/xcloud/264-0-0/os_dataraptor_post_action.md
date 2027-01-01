---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50a8fbc2dc5bddd3060789ea61ca9c9e29f98fd3a1dc963ca35c685ada544bd8
title: Omnistudio Data Mapper Post Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_post_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_post_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ad25a3d4b564bdba570760363e0b05a67faba848f9692e10858c8a50fbd5be6
description: For the managed package runtime, a Data Mapper Post Action invokes a Data Mapper Load to write data to one or more Salesforce objects.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Post Action (Managed Package)

For the managed package runtime, a Data Mapper Post Action invokes a Data Mapper Load to write data to one or more Salesforce objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For a non-LWC Omniscript, you must create the Data Mapper Load to be called before creating the Data Mapper Post Action. For an LWC Omniscript, if the Data Mapper Load doesn't already exist, you can create it by clicking **Create New Data Mapper** immediately after dragging the Data Mapper Post Action into the Omniscript structure panel.

1. Drag the Data Mapper Post Action into the Omniscript's structure panel.
2. To select the Data Mapper Load to be called, click in the **Data Mapper Interface** field and select from the list. You can type in the field to filter the list.
3. Use the Send Transformations properties to trim or rename the input JSON so it has the structure the Data Mapper Load expects. See [Manipulate JSON with the Send/Response Transformations Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties.htm&release=264.0.0&type=5 "For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.").

- **[Omnistudio Data Mapper Post Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_post_action_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, this page contains information on Data Mapper Post Action Properties.