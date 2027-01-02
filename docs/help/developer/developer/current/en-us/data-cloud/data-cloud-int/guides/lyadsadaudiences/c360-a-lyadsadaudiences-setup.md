---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a6c4f80ee0624bc92a5e292f9cf9cf7254c135557d0ce1257546ab67698f1a
title: Set Up a Connection to LY Ads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/lyadsadaudiences/c360-a-lyadsadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-lyadsadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69524061eb01ca56b5d417e3b320b85f76d340e78db4b3329b6b3556e4106fbf
products:
  - Data 360
---
# Set Up a Connection to LY Ads

Create activation targets and activate your Data 360 segments to LY Ads.

**note:** This process is a multi-step solution that requires different roles and permission sets to complete in Data 360 and LY Ads.

1. [Create an advertising account on LY Ads.](https://promotionalads.business.yahoo.co.jp/olsui/signup/index/)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. When redirected to LY Ads, log in to LY Ads with your LINE Business ID and authorize the connection. The LY Ads API uses the OAuth 2.0 framework for authentication. From the prompt, select the account you want to connect to.

   **note:** LY Ads is part of LY Corporation, which also operates the LINE messaging platform. Log in to LY Ads with the LINE Business ID associated with your LY Ads account. LY Ads can require an "Integrated Business ID" to log in. Follow their instructions to connect your Yahoo! Japan or LINE accounts to their new "Integrated Business ID" in LY Ads. See [Integrate your Business ID](https://ads-help.yahoo-net.jp/s/article/H000054842?language=en_US).

5. Click **Enable**.

## Next Steps

After the activation target is active, create your [user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to LY Ads.
