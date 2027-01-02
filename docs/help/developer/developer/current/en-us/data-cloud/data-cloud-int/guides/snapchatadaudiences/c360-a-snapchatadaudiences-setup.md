---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c8bbdcb3ce8a7c566c76f21ec0d1e1b5e4b3b3fdebe336f799fc516a231ce92
title: Set Up a Connection to Snapchat Ads Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/snapchatadaudiences/c360-a-snapchatadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snapchatadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 597a2255e6c2e31113e4ddc75e2d0eb31847ccb6347fe5ae71a946bee0bebda7
products:
  - Data 360
---
# Set Up a Connection to Snapchat Ads Manager

Create activation targets and activate your Data 360 segments to Snapchat Ads Manager.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and Snapchat Ads Manager.

1. [Create an advertising account on Snapchat Ads Manager.](https://businesshelp.snapchat.com/s/article/create-ad-account?language=en_US)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. Select the ad account where you want to activate your user segments. The authentication method used is OAuth 2.0 with a picklist of ad accounts where the user has permission. See [Ad Account Roles and Permissions](https://businesshelp.snapchat.com/s/article/roles-permissions-ad-account?language=en_US).

5. Click **Enable**. The activation target becomes active.

## Next Steps

After the connection is active, [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to Snapchat Ads Manager.
