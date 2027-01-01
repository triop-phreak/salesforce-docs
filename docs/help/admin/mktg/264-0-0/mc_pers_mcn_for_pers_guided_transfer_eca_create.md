---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ba41239a9bee8ea8f4660de958a196fb3d919973230414c188bd8abb8fdedd
title: Create an External Client App for the Guided Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_eca_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_eca_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 248aa36ea1c62756e2d71a484d05f94a084f06750f833afa0eb5f03c745b04bc
description: The first step in the guided transfer is to create an External Client App. You use this app in your Salesforce org to authorize Marketing Cloud Personalization to deploy your data model, data streams, and metadata to the org. Create a separate External Client App for each dataset that you connect.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create an External Client App for the Guided Transfer

The first step in the guided transfer is to create an External Client App. You use this app in your Salesforce org to authorize Marketing Cloud Personalization to deploy your data model, data streams, and metadata to the org. Create a separate External Client App for each dataset that you connect.

Using one External Client App per dataset lets you manage and revoke each dataset’s access to the org independently.

1. In your Salesforce org, create an External Client App with OAuth enabled.
    
    For more information, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5&language=en_US).
2. Add these OAuth scopes.
    
    - `api`
    - `id`
    - `refresh_token`
3. For the callback URL, enter the **Callback URL** value from the **Salesforce Connection** panel in the **Authenticate** step on the Marketing Cloud Personalization **Guided Transfer** page.
    
    To find the callback URL, see [Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5 "Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.").
4. Save the app, and then copy its consumer key and consumer secret.
    
    You enter the consumer key and consumer secret when you connect your dataset.

#### See Also

- [_Salesforce Help:_ Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5&language=en_US)
- [Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5 "Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.")