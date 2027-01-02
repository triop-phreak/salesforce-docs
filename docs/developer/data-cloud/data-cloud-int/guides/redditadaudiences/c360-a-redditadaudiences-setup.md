---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c12271580117dbfc5bd488ab0d3576dc173ccc4c3c2489f91bea8bec7c2d8df
title: Set Up a Connection to Reddit Ads Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/redditadaudiences/c360-a-redditadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redditadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 348698418283f22ce5e40be13817d5c501bc1651730906c7e2f3f4593128528b
products:
  - Data 360
---
# Set Up a Connection to Reddit Ads Manager

Create activation targets and activate your Data 360 segments to Reddit Ads Manager.

**note:** This process is a multi-step solution that requires different roles and permission sets to complete in Data 360 and Reddit Ads Manager.

1. [Create an advertising account on Reddit Ads Manager.](https://business.reddithelp.com/s/article/Create-and-manage-your-Reddit-Ads-account)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. Select the ad account where you want to activate your user segments. Authenticate with OAuth 2.0, and then select from a picklist of ad accounts you have permission to use.

5. Click **Enable**.

## Next Steps

After the activation target is active, create your [user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to Reddit Ads Manager.
