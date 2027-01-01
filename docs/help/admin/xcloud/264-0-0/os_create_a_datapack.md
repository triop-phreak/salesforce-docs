---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62bca8dd44376c54bd2dc749ff441101ed21d2cd3a2a44b9d86ad614bb777ea1
title: Create a DataPack or a MultiPack (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_datapack.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_datapack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5396e035277dcaef620eb387fec9f2e692275e15c67d993dd1ff612d82d710a
description: For the managed package runtime, to deploy data between orgs, you can create and export DataPacks, which are files with a selected object’s data in JSON format. A single DataPack contains one main object and its dependent objects. A MultiPack is a DataPack that contains multiple main objects and their dependent objects.
products:
  - Omnistudio
release: "264"
---
# Create a DataPack or a MultiPack (Managed Package)

For the managed package runtime, to deploy data between orgs, you can create and export DataPacks, which are files with a selected object’s data in JSON format. A single DataPack contains one main object and its dependent objects. A MultiPack is a DataPack that contains multiple main objects and their dependent objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. To export from its designer, open the object.
    
    To select multiple objects, go to a page that lists the objects to export, such as Omniscripts in the Omnistudio app, then select the objects to export.
2. For objects with versions, such as Omniscripts, expand the names to display the versions, then select the versions to export.
3. Click **Export**.
4. In the Export DataPack dialog box, click **Next**.
5. In the Review dialog box, click **Next**.
6. To avoid overwriting an existing DataPack, specify a unique name and version.
7. To add the DataPack to the Published subtab of the Omnistudio DataPacks tab and make it available to connected orgs, select **Add to Library**.
    
    When you publish a DataPack, selecting **Download** is optional.
8. To download the DataPack JSON to your local machine, select **Download**.
9. Click **Done**.
    
    If you selected **Download**, the DataPack is created and downloaded to your download directory.