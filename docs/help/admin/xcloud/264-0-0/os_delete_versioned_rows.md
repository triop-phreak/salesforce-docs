---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d76c162c822d03bb1fdba5a4bf77247fbc497945038d19f70e123a94b855d62
title: Delete Versioned Rows (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_delete_versioned_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_delete_versioned_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7be021e7dfa3a1df9541eb83f05249426c6752f0a9c769aa47f8b1472b64089
description: For the managed package runtime, you can delete individual rows from a row-versioned calculation matrix.
products:
  - Omnistudio
release: "264"
---
# Delete Versioned Rows (Managed Package)

For the managed package runtime, you can delete individual rows from a row-versioned calculation matrix.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip

You don't have to delete rows from matrices to make Vlocity's row-versioning work. You can leave existing rows in place. When the matrix is called, the row with the most recent **Start Date** is used.

To delete a single row from a version of a calculation matrix:

1. Open the calculation matrix.
2. Deselect the Enabled checkbox if this matrix is enabled.
3. On the **Related** tab, open the version of the calculation matrix you want to delete a row from.
4. In the header, click the pencil beside **Enable**.
5. Deselect Enable, then click **Save**.
6. Find the row you want to delete.
7. Click the trash can icon at the right side of the row to be deleted.
8. On the message that appears, click **OK**.
9. Click **Save Data**.