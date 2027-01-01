---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c90ad4624c48a61f35ae2d2701bc579867a7b60396255ae62fc5fc1f60b232f2
title: Setting Object Permissions and Enabling APIs, Visualforce Pages, and Apex Access (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setting_object_permissions_and_enabling_apisvisualforce_pagesand_apex_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setting_object_permissions_and_enabling_apisvisualforce_pagesand_apex_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3ab99ecc47ff8aecb9d3382ecb0f6f6b2a1fcc690bf916eee3ef609592bbba5
description: For the managed package runtime, Vlocity allows guest users to create and update the records to which Sharing Rules grant access. No additional configuration is necessary for this expanded access.
products:
  - Omnistudio
release: "264"
---
# Setting Object Permissions and Enabling APIs, Visualforce Pages, and Apex Access (Managed Package)

For the managed package runtime, Vlocity allows guest users to create and update the records to which Sharing Rules grant access. No additional configuration is necessary for this expanded access.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To grant guest user access, see [Give Secure Access to Unauthenticated Users with the Guest User Profile](https://help.salesforce.com/articleView?id=platform.networks_public_access.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Beginning with the Winter '20 Salesforce release, [Guest Users](https://help.salesforce.com/articleView?id=networks_public_access.htm&language=en_US), also called anonymous users, cannot access any records by default. Criteria-based Sharing Rules grant them read-only access. This affects all Salesforce orgs. For details, see [Guest User Record Access Development Best Practices](https://www.learncommunitycloud.com/s/news/guest-user-record-access-development-best-practices-20Y1U000000UkITUA0).

1. From the Profile for the users who will be accessing the Community, click **Edit**. Click **API Enabled**.
2. Scroll down to Custom Object Permissions and enable **Create**, **Read**, **Edit**, and **Delete** permissions for the Application, Omniscript Definitions, and Vlocity Omniscript objects.
3. Click **Save**.
4. Return to the Profile. Scroll down to Enabled Apex Class Access and click **Edit**.
5. Move all Vlocity classes and any Omniscript-related Custom Classes into the Enabled Apex Classes section and click **Save**.
6. Return to the Profile and scroll down to the Enabled Visualforce Page Access section and click **Edit**.
7. Move all Vlocity VF pages and any Omniscript-related Visualforce pages into the Enabled Visualforce Pages section and click **Save**.