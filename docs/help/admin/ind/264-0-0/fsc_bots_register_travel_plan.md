---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7054bb857cce8f719997d8283f8e55981dcfe552b649f49a0243f64bbf7686c
title: Register an International Travel Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_bots_register_travel_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_bots_register_travel_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3157bbec3973757aeb693953e1c96b57106ce313b5dbc4ca80ddb6dfb89ee937
description: Use the provided test data to see how you can register an international travel plan with Einstein Bots for Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Register an International Travel Plan

Use the provided test data to see how you can register an international travel plan with Einstein Bots for Financial Services Cloud.

1. Go to <YOUR\_SITE\_URL>/FSCBot\_Landing.
    
    <YOUR\_SITE\_URL> is the site that you created. See [Create and Edit Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_creating_and_editing_sites.htm&language=en_US).
2. In the chat window, select **Register Travel Plan**.
3. For the card against which you want to register a travel plan, provide 875769 as the last six digits
    
    In fact, you can use the last six digits of any card in the Financial Accounts tab in your Salesforce org. You accessed this information in [Get Started](https://help.salesforce.com/s/articleView?id=ind.fsc_bots_getstarted.htm&release=264.0.0&type=5 "The test data to get started is located in the FSC Einstein Bots Manager.").
4. Provide the email address associated with this card. You accessed this information in [Get Started](https://help.salesforce.com/s/articleView?id=ind.fsc_bots_getstarted.htm&release=264.0.0&type=5 "The test data to get started is located in the FSC Einstein Bots Manager.").
5. Provide the verification code you received by email.
    
    The verification code is sent to the primary owner’s email address.
6. Select the card for which you wish to register your travel plan.
7. Provide the name of the country you’re traveling to, with trip start and end dates.

The bot creates a case for this travel plan registration and provides you with a case number that you can use to follow up with a human agent later.