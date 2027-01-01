---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b04f79992e046510521a09bc4477157846c1955d4a26ad277bfe8165b0d5fda6
title: Handle a Login Failed Message (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_handle_a_login_failed_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_handle_a_login_failed_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2863909f21f8d9b36347e7d2c150806b77fea98c1debb65628fb6225259f4a1
description: For the managed package runtime, if you refresh a Source or Target org and see a Login Failed ... Please Login Again message, you can fix the error.
products:
  - Omnistudio
release: "264"
---
# Handle a Login Failed Message (Managed Package)

For the managed package runtime, if you refresh a Source or Target org and see a `Login Failed ... Please Login Again` message, you can fix the error.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. If the Configure Workspace dialog isn't open, click the Edit icon on the main IDX Workbench screen to open it.
2. Don't delete the Source or Target org, but select **New Environment** from the Source or Target drop-down list.
3. Follow steps 6 through 8 of the instructions for deploying between orgs above.
4. In the Configure Workspace dialog, click **Save**.