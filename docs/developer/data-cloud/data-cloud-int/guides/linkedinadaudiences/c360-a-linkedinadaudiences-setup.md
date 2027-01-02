---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4301ed1128fa91f22bb9fd126e3f13bec47fda752ba6e1480613039668765db1
title: Set Up a Connection to LinkedIn Campaign Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/linkedinadaudiences/c360-a-linkedinadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedinadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f83b0fc89d5c4e6e1e1cf854fb7844bf81c59714a1d84dd19eabf3e8c2e9b6cd
products:
  - Data 360
---
# Set Up a Connection to LinkedIn Campaign Manager

Create activation targets and activate your Data 360 segments to LinkedIn Campaign Manager.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and LinkedIn Campaign Manager.

Before you begin:

1. Create an advertising account on [LinkedIn Campaign Manager](https://business.linkedin.com/advertise/ads/business-manager#accordion-3aa3b22666-item-0680e243dc).
2. Optionally, create a [Named Credential for LinkedIn Ads Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_create_named_credential.htm&type=5).

Complete these steps in Data 360.

3. [Set up an External Activation Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&language=en_US&type=5).
4. [Create an External Platform Activation Target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5).
5. For the **Authentication Method**, select an option.
   - To use a named credential, select **Use Connector**, and then select the connection.
   - To authenticate directly with LinkedIn Ads, select **Direct OAuth**, and enter your credentials.
6. Click **Enable** to turn on the activation target.

## What's Next
After the connection is active, [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to LinkedIn Campaign Manager. To activate your segments to LinkedIn Ads, use either Emails or Mobile Advertising IDs. To activate with both types of IDs, activate the segments twice as two separate lists.
