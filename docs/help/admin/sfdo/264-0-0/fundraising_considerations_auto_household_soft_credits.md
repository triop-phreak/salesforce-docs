---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb5a780583398a61465493286b44639e9b77bb086532e6e1e03580a07e5770e
title: Considerations for Automatic Household Soft Credits in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_considerations_auto_household_soft_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_considerations_auto_household_soft_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d10c3f30dd18599526b8d752da1d72379a9d845b4908e6ab7dad1466eea8758f
description: Before you turn on automatic household soft credits, review how Salesforce creates, preserves, and updates soft credits for household members.
products:
  - Nonprofit
release: "264"
---
# Considerations for Automatic Household Soft Credits in Nonprofit

Before you turn on automatic household soft credits, review how Salesforce creates, preserves, and updates soft credits for household members.

## When Salesforce Creates Household Soft Credits

Salesforce creates household soft credits when Gift Entry, gift commitment processing, or the Business Process (BP) API creates a gift transaction. Salesforce also supports bulk processing.

Salesforce doesn't create household soft credits for gift transactions that users create manually. Salesforce also doesn't create soft credits for gift transactions that existed before you turned on the feature. To add soft credits to existing gifts, use the Create Household Soft Credits for Gift Transactions invocable action in Flow, Apex, or REST API. See [Fundraising Invocable Actions](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_invocable_actions.htm&release=264.0.0&type=5 "Learn about the object-level access that's required for using invocable actions in Fundraising.").

## Household Members That Receive Soft Credits

Salesforce creates a soft credit for each household member who has an active account contact relationship that's included in the group. The household account needs a party relationship group with the type Household.

Salesforce doesn't create a soft credit for the household account itself. Salesforce doesn't exclude members based on age or a deceased date unless your exclusion formula does.

## Soft Credit Amount, Currency, and Role

Each household soft credit is for 100% of the gift amount. Salesforce uses the currency of the gift transaction and the role that you select in Setup.

In Gift Entry, users can change the role or amount in the Soft Credit window before they save the gift. Soft credits that users add manually stay in place when Salesforce adds household member soft credits.

## Donor Changes

If a user changes the donor on a gift transaction, the existing soft credits stay in place. If the new donor already has a soft credit on the gift, Salesforce deletes that soft credit.

## Gift Reprocessing

If Salesforce processes a gift transaction again, Salesforce doesn't create duplicate soft credits. If you add household members after the first run, Salesforce creates soft credits for the new members.

SEE ALSO:

- [Create Soft Credits for Household Members Automatically](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_auto_create_household_soft_credits.htm&release=264.0.0&type=5 "Give every eligible household member credit when a household donor gives by automatically creating gift soft credits.")