---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a64b7adf7d293c915cf1328be120cb759adb37d22ed7f9501160a87688b3a7c3
title: Set Up an X Ads Activation Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/xadsadaudiences/c360-a-xadsadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-xadsadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d4994505fae32dc07a5798fe0a9e3bd049b2cc4a11ef1ebba05838f3778ff4f
products:
  - Data 360
---
# Set Up an X Ads Activation Connection

Create activation targets and activate your Data 360 segments to X Ads.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and X Ads.

1. [Create an advertising account on X](https://help.x.com/en/business-and-advertising/ads-account-creation).

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. Select the ad account where you want to activate your user segments. Authenticate with OAuth, and then select from a picklist of ad accounts that you can access.

5. Click **Enable**.

## Next Steps

After the activation target is active, create your [user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to X Ads.
