---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1908c500d4b4f12e833d4e4f2fbf8488307b91ef6938e60eeeb1332ee4eeede
title: Import a Data Pack (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_import_a_datapack.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_import_a_datapack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0553454d9184fc717960b41d66d8f3b3649fedcdd659999c519fea70501d869
description: For the managed package runtime, after you create a data pack, you can import it into another org.
products:
  - Omnistudio
release: "264"
---
# Import a Data Pack (Managed Package)

For the managed package runtime, after you create a data pack, you can import it into another org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_warning.png)

Warning

The name and version of each data pack must be unique. If you import a data pack that has the same name as an existing data pack, the existing data pack is overwritten.

You can import data packs of some older Omnistudio for Managed Packages objects into an Omnistudio org with standard objects and runtime. Omnistudio Data Mapper, Integration Procedure, and LWC-enabled Omniscript custom objects are automatically converted to standard objects.

Some components can’t be imported:

- Data packs of Omnistudio standard objects into an Omnistudio for Managed Packages org
- Cards between Omnistudio and Omnistudio for Managed Packages orgs

1. Download the data pack from the source org.
2. Log in to the target org.
3. Go to the appropriate designer tab and click **Import**.
4. When prompted, browse to the data pack file and click **Open**.
5. Click **Next** and respond to the import wizard prompts until the file is imported.