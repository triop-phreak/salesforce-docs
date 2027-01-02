---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79a7810efebacf1399e3f966ed42f57d774f38b1a3111606e8e660cccf91e6e1
title: Set Up a Connection to Amazon Ads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/amazonadsadaudiences/c360-a-amazonadsadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-amazonadsadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3f3f1816a35fff7f4eb872fb967c0d67b1dd8d484775a54e3861d162078840a
products:
  - Data 360
---
# Set Up a Connection to Amazon Ads

Create activation targets and activate your Data 360 segments to Amazon DSP.

**note:** This process is a multi-step solution that requires different roles and permission sets to complete in Data 360 and Amazon Ads.

1. [Create an advertising account on Amazon Ads.](https://advertising.amazon.com/API/docs/en-us/guides/account-management/accounts/create-accounts)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure the platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. When redirected to Amazon Ads, select the Amazon DSP account where you want to activate user segments. If you also have a linked AMC instance, you can optionally select it here. The authentication method used is OAuth 2.0.

5. Click **Enable**.

## Next Steps

After the connection is active, [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to Amazon Ads.
