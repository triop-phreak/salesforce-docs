---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d708a411bca69b68d951277cc8c6ec53d30544727115ecb602da2ccd87c9881e
title: Report a Lost Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_bots_report_lost_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_bots_report_lost_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8467aece57f0c09a48e4e8a54f0b1f5c9c35fafc4793834b95d7750ce914ea6f
description: Use the provided test data to see how you can report a lost card to Einstein Bots for Financial Services Cloud. Block a card even if several cards are available for a customer. If an international travel plan has been registered, choose to have the replacement card delivered to the home address or one of the registered travel destinations.
products:
  - Financial Services
release: "264"
---
# Report a Lost Card

Use the provided test data to see how you can report a lost card to Einstein Bots for Financial Services Cloud. Block a card even if several cards are available for a customer. If an international travel plan has been registered, choose to have the replacement card delivered to the home address or one of the registered travel destinations.

1. Go to <YOUR\_SITE\_URL>/FSCBot\_Landing.
    
    <YOUR\_SITE\_URL> is the site that you created. See [Create and Edit Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_creating_and_editing_sites.htm&language=en_US).
2. In the chat window, select **Report Lost Card**.
3. For the card you want to report as lost, enter 875769 as the last six digits.
    
    In fact, you can use the last six digits of any card in the Financial Accounts tab in your Salesforce org. You accessed this information in [Get Started](https://help.salesforce.com/s/articleView?id=ind.fsc_bots_getstarted.htm&release=264.0.0&type=5 "The test data to get started is located in the FSC Einstein Bots Manager.").
4. Provide the email address associated with this card. You accessed this information in [Get Started](https://help.salesforce.com/s/articleView?id=ind.fsc_bots_getstarted.htm&release=264.0.0&type=5 "The test data to get started is located in the FSC Einstein Bots Manager.").
5. Provide the verification code you received by email.
    
    The verification code is sent to the primary owner’s email address.
6. Select the card you want to report as lost, and confirm your choice.
7. If you have a registered plan, confirm the destination address of the card.

The bot creates a case for this lost card and provides you with a case number that you can use to follow up with a human agent later.