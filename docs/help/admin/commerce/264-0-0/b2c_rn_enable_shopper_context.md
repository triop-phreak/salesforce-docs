---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97673edacf97729ceb9f77bf5a45b172da9a1295c81cfab4278e72bb81ececdd
title: Enable the Shopper Context API in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_enable_shopper_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enable_shopper_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11ad14181a123dc87844a321d0ef53c8fc0c161726819bf8b26989dd0e003370
description: The Shopper Context feature toggle is now exposed in Business Manager. Use the toggle for each B2C Commerce instance you want to use the API.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable the Shopper Context API in Business Manager

The Shopper Context feature toggle is now exposed in Business Manager. Use the toggle for each B2C Commerce instance you want to use the API.

Why: Use the Shopper Context API to add personalization features for your shoppers, such as:

- Sending a specific promotion based on the shopper’s store selection.
- Giving early access to products if the shopper is at a specific location.

You can use the Shopper Context API to track contextual information about a shopper, such as location, device type, and more. You can even set a date and time in the future to preview responses for upcoming site changes.

How: To set the feature toggle for an instance, you are required to have the Account Manager, Business Manager Administrator role assigned to your Account Manager user profile. To set the toggle, in Business Manager select **Administration** | **Global Preferences** | **Feature Switches**, and check **Enable Shopper Context**.

#### See Also

- [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api.html)