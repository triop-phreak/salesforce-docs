---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0926ddb2b9977699a7380c8174b8fd6f3f61706738ede9f4fc254006d3e989d0
title: Set Up a Connection to Meta Ads Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/metaadaudiences/c360-a-metaadaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-metaadaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d33bc91c72debeb0c96d27e1624be4943e57934eda382a6678b43d8b7c908ac
products:
  - Data 360
---
# Set Up a Connection to Meta Ads Manager

Create activation targets and activate your Data 360 segments to Meta Ads Manager.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and Meta Ads Manager.

1. [Create an advertising account on Meta Ads Manager.](https://www.facebook.com/business/help/407323696966570)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. When redirected to Meta, select the ad account where you want to activate user segments. The authentication method used is OAuth 2.0 with a picklist of accounts where the user has permission. For more information about Meta Business Manager permissions, see [Add People to a Business Portfolio and Assign a Business Asset](https://www.facebook.com/business/help/2169003770027706).

5. Click **Enable** to turn on the activation target.

## Next Steps

After the connection is active, [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to Meta Ads Manager.
