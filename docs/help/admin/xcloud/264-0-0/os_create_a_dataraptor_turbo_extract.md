---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08f96f50074be613a1044038222f7d9386c0fa80b89321325c013a7cfe01cc73
title: Create an Omnistudio Data Mapper Turbo Extract (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_turbo_extract.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_turbo_extract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 778cff7ff422ed8b568c5b9c7d8f5bad130cf9e7343f9ebfa4034891be2d5442
description: For the managed package runtime, to create a Data Mapper Turbo Extract, specify its name, input and output types, and permissions.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Turbo Extract (Managed Package)

For the managed package runtime, to create a Data Mapper Turbo Extract, specify its name, input and output types, and permissions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Data Mapper Designer tab and click **New**. The Create Data Mapper Interface dialog is displayed.
2. Specify configuration settings as follows:
    
    - **Data Mapper Interface Name** — Descriptive name, displayed on the Data Mapper Designer tab's list of Data Mappers.
    - **Interface Type** — Turbo Extract
    - **Input Type** — JSON (for Omniscripts), XML, or Custom
    - **Output Type** — JSON (for Omniscripts) or Custom
    - Required Permission — (Optional) If specified, this setting limits who can run this Integration Procedure. Specify a comma-separated list of custom permission names.
    - **Description** — Optional high-level overview of the Data Mapper.
3. Click **Save**. The designer page is displayed.