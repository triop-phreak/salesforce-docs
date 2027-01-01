---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f9f4b60466ce499a9a80559ef854ac393da3f2b07d2a1e48a4177c1412e93f6
title: Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dc1dde4f1947d2328540861f13c8413d563183faaca30d404cafa40925639b4
description: For the managed package runtime, after you create the Omniscript and upload your PDF, you must create a Data Mapper to map the information from the Omniscript to the PDF.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF (Managed Package)

For the managed package runtime, after you create the Omniscript and upload your PDF, you must create a Data Mapper to map the information from the Omniscript to the PDF.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Omniscript, click Preview and fill in test data to populate the JSON of the Omniscript.
2. Copy the Omniscript's JSON data.
3. From the Data Mapper tab, click **New**.
4. For **Interface Type**, select **Transform**.
5. Enter an Interface name.
6. In the **Input Type** field, select **JSON**.
7. In the **Output Type** field, select **PDF**.
8. In the **Target PDF** field, select an existing PDF, and click **Save**.

What’s next: [Map Fields From the Omniscript to the PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_map_omniscript_fields_to_a_pdf.htm&release=264.0.0&type=5 "For the managed package runtime, populate a PDF with Omniscript data by mapping the Omniscript JSON data to the PDF.").