---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77509193aae106b7da14088bc9e30954749f87fb5d6605e55a6370763e3c4363
title: Set Up a Permission Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-permission-set.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-permission-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff73853554bd1b3199cd71fa289cbc08c3aa9dc4f7d237a8ab291a79d1d1acf5
products:
  - Mobile App
---
# Set Up a Permission Set

Another way to enable mobile apps for your Experience Cloud site is through a permission set.

1.  To add the API Enabled permission to an existing permission set, in Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**, select the permission set, and skip to Step 6.

2.  To create a permission set, in Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**.

3.  Click **New**.

4.  Give the Permission Set a label and press `Return` to automatically create the API Name.

5.  Click **Next**.

6.  Under the Apps section, click **App Permissions**.

    ![App Permissions link](https://developer.salesforce.com/docs/media/permission_set_overview.png '{"class": "image-framed image-md"}')

7.  Click **App Permissions** and select **System** | **System Permissions**.

    ![System Permissions link](https://developer.salesforce.com/docs/media/app_permissions.png '{"class": "image-framed image-md"}')

8.  On the System Permissions page, click **Edit** and select **API Enabled**.

9.  Click **Save**.

10. From Setup, enter `digital experiences` in the Quick Find box, select **All Sitees**, and click **Workspaces** next to your site name.

11. In Administration, click **Members**.

12. Under Select Permission Sets, add your API-enabled permission set to **Selected Permission Sets**.

Users in this permission set now have API access.
