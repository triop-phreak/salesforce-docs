---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d7ddc7d7a67134c9b9f21289108f9168601a6857604eb8108d0838582808cff
title: Set Up a Connection to TikTok Ads Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/tiktokadaudiences/c360-a-tiktokadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tiktokadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f9067de7eea1e0d8c38d94cc8e05259d77d6bf9ada66e952f18409f45fa1d4c
products:
  - Data 360
---
# Set Up a Connection to TikTok Ads Manager

Create activation targets and activate your Data 360 segments to TikTok Ads Manager.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and TikTok Ads Manager.

1. [Create an advertising account on the TikTok platform.](https://ads.tiktok.com/help/article/create-tiktok-ads-manager-account)

2. [Set Up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. When redirected to the TikTok Ads Manager platform, verify the connection and accept the terms and conditions.
   The authentication method used is OAuth 2.0 with a picklist of accounts where the user has permission. For more information on authentication to the TikTok platform, see [About Business Center Roles and Permissions](https://ads.tiktok.com/help/article/about-business-center-roles-and-permissions?lang=en).

5. Click **Enable** to enable the activation target.

After the connection is active, you can [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to TikTok Ads Manager.
