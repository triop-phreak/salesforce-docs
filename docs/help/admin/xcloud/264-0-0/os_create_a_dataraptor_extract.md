---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 990595792fc53e6d86b149a4e1c8fd3fb64aac7961613f52e0b4185a8d92130d
title: Create an Omnistudio Data Mapper Extract (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_extract.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_extract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e87f861cd5caf17f2e52652fc82fbb10f6cbeb3a8c27d685481e3aefcb648d
description: For the managed package runtime, to create a Data Mapper Extract, specify its name, input and output types, and permissions.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Extract (Managed Package)

For the managed package runtime, to create a Data Mapper Extract, specify its name, input and output types, and permissions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Data Mapper Designer tab and click New. The Create: Data Mapper Interface dialog is displayed.
2. Specify configuration settings:
    
    - Data Mapper Interface Name — Descriptive name, displayed on the Data Mapper Designer tab's list of Data Mappers.
    - Interface Type — Extract
    - Input Type — JSON (for Omniscripts), XML or Custom
    - Output Type — JSON (for Omniscripts), XML or Custom
    - Required Permission — If specified, this setting limits who can run this Integration Procedure. Specify a comma-separated list of custom permission names.
    - Description — Optional high-level overview of the Data Mapper.
3. Click Save. The Extract tab of the designer page is displayed.

What’s next: [Define the Initial Extraction (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_define_the_initial_extraction.htm&release=264.0.0&type=5 "For the managed package runtime, on the Extract tab, you specify the Salesforce objects to be queried and the filters that determine the data to be returned from the object. You can also specify a limit and offset for paging or a field on which to sort.").