---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9555c545bc328ce0874fd1f3c40d5dd90da753e5a7dd4718bbb33ef500225392
title: Delete an Entire Matrix Version (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_delete_an_entire_matrix_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_delete_an_entire_matrix_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39edff7d0d25fc9ffb4d1922f9c9c27a6024bd7eb0486b954ac2dd6d57a88632
description: For the managed package runtime, you can delete all the data from a specific version of a row-versioned calculation matrix.
products:
  - Omnistudio
release: "264"
---
# Delete an Entire Matrix Version (Managed Package)

For the managed package runtime, you can delete all the data from a specific version of a row-versioned calculation matrix.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_warning.png)

Warning

Don't delete all data from any calculation matrix version unless you're absolutely sure you need to. This action can cause problems with calculation procedures that use data from the calculation matrix.

1. Open the calculation matrix.
2. On the **Related** tab, open the version of the calculation matrix you want to delete.
3. Click **Delete Data**.
4. On the message that appears, click **OK**.
5. Click **Save Data**.