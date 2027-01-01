---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c66db3974ecf29cba9e7428ddd93ffd96635b5df59d4de562e0ba2013a51bf8e
title: Insurance Direct to Customer Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_direct_to_customer_quoting_613241.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_direct_to_customer_quoting_613241.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5d5b114ac1bdd6524da1f5c8bac711a9ec0d13a752688b2c2dbec305792446e
description: Empower guest users and customers to create their own quotes whenever they want with Direct to Customer Quoting. Give your independent customers (and potential customers) the freedom to explore options on their own, and free up your agents and CSRs to help even more customers.
products:
  - Insurance
release: "264"
---
# Insurance Direct to Customer Quoting

Empower guest users and customers to create their own quotes whenever they want with Direct to Customer Quoting. Give your independent customers (and potential customers) the freedom to explore options on their own, and free up your agents and CSRs to help even more customers.

Simply put, Direct to Customer Quoting cuts out the middle man. Guest users and authenticated customers can create and update their own quotes on your Digital Experience Site, and explore options at their own pace from the comfort of their own homes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This feature is only available for users that have the Customer Community or Customer Community Plus licenses. Learn more about user licenses [here](https://help.salesforce.com/articleview?id=platform.users_understanding_license_types.htm&type=5).

There are two types of Direct to Customer Quoting: Guest User Quoting and Customer Quoting.

Let's dig a little deeper into both types.

## Guest User Quoting

A guest user is an unauthenticated user of your Experience Site. You haven’t granted them login credentials and they don’t have an affiliation with your organization (yet). Guest users can create and update their own quotes, and even issue policies based on those quotes. However, we encrypt the `quoteId` and `opportunityId` for guest users, and they can’t see these Ids.

Here's an example of Guest User Quoting:

_Riley wants to see if switching auto insurance providers could save her money. Riley creates a quote and compares the coverage and price offered in the quote to her current policy._

## Customer Quoting

A customer is someone (like a policyholder) that you've granted credentials to. You authenticated these users as customers for your Experience Site. After they're logged in, customers can:

- Create quotes for new products or coverages
- Revise existing quotes
- Create endorsement quotes for existing policies

Here's an example of Customer Quoting:

_Beth and Jerry want to know how much it would cost to add their daughter as a driver on their policy. They log into their Experience Site and create a quote to see how this change would affect the price of their policy._

You can assign the Insurance Self Quoting permission set to a customer to grant them access to self quoting capabilities.

## Insurance Self Quoting Permission Set

The Insurance Self Quoting permission set is a blank permission set. `InsQuote` services check to see if the user has the Insurance Self Quoting permission set. If the user has the Insurance Self Quoting permission set, the service runs. If the Insurance Self Quoting permission set isn’t tied to the user and the user tries to run an OmniScript, Integration Procedure, or UI function that uses this service, the service doesn't run and the guest user sees an error message.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important The InsuranceSelfQuoting permission set is not accessible within a Permission Set Group.

## Services

Quoting requires access to the Quote and Opportunity objects, but by default Customer Experience Site users don't have access to these objects. You can provide users with limited access to the Quote and Opportunity objects through services. These services use encrypted IDs for customers and guest users for added security.

We enhanced these services to support Direct to Customer quoting:

- [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")
- [InsQuoteService:getAccountQuotes](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getaccountquotes.htm&release=264.0.0&type=5 "Use this service to retrieve quote records associated with an accountId.")
- [InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")
- [InsQuoteService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in quote flows to invoke underwriting rules you've added to a product.")
- [InsQuoteService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokerules.htm&release=264.0.0&type=5 "Use this service to Invoke state transition rules associated with a target state transition on a target quote.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you want services to calculate taxes and fees, you must add read permission for the PriceListEntry\_\_c object to the Customer Community user permission set.

## Additional Access

You can provide additional access to the customer quoting capabilities with these permission sets:

- Insurance Create/Update Census Data Permission Set
- Insurance View Census Data Permission Set