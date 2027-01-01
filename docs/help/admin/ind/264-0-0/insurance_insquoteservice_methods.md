---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70cb080dbac9eb95a9890baa0aa4eb22a3351e38fe43a5303e6ddef53d7ac21f
title: InsQuoteService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef656d59375cf0f76803ed8dffd4c765622e335987fe4c301eef916df7a841d
description: These are the available InsQuoteService methods.
products:
  - Insurance
release: "264"
---
# InsQuoteService Methods

These are the available InsQuoteService methods.

- **[InsQuoteService:addInsuredItem](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__addinsureditem.htm&release=264.0.0&type=5)**  
    Use this service to add insured items to quotes.
- **[InsQuoteService:calculateTaxesAndFees](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__calculatetaxesandfees.htm&release=264.0.0&type=5)**  
    Use this service to calculate and save taxes and fees on a target quote.
- **[InsQuoteService:cloneQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__clonequote.htm&release=264.0.0&type=5)**  
    Use this service to clone a quote.
- **[InsQuoteService:createEndorsementQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_createendorsementquote.htm&release=264.0.0&type=5)**  
    Use this service to create an endorsement quote with quote line items for single-root and multi-root policies.
- **[InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5)**  
    Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the `quoteId` of the quote to be updated must be included in the remote options.
- **[InsQuoteService:createUpdateQuoteFromExternal](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequotefromexternal.htm&release=264.0.0&type=5)**  
    Creates a quote or updates an existing quote with new information through an inbound API call from an external system.
- **[InsQuoteService:getAccountQuotes](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getaccountquotes.htm&release=264.0.0&type=5)**  
    Use this service to retrieve quote records associated with an `accountId`.
- **[InsQuoteService:getPlanSpecs](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getplanspecs.htm&release=264.0.0&type=5)**  
    Use this service to get all the quote line items (that is to say, the plan specs) associated with a specific product.
- **[InsQuoteService:getProductSpecs](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getproductspecs.htm&release=264.0.0&type=5)**  
    Use this service in an OmniScript to get a list of specific product specs used in a quote, at the Quote Line Item level, and which includes product information.
- **[InsQuoteService:getQuoteVersions](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquoteversions.htm&release=264.0.0&type=5)**  
    Use this service to retrieve different versions of a quote based on its Opportunity Id, and then return a list of quotes based on the Quote field set **QuoteCompareHeader**.
- **[InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5)**  
    Use this service to get all of the quote details as JSON.
- **[InsQuoteService:getRuleLogs](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_getrulelogs.htm&release=264.0.0&type=5)**  
    This service retrieves rule logs for a target quote, sorted by execution date in ascending order.
- **[InsQuoteService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&release=264.0.0&type=5)**  
    Use this service in quote flows to invoke underwriting rules you've added to a product.
- **[InsQuoteService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokerules.htm&release=264.0.0&type=5)**  
    Use this service to Invoke state transition rules associated with a target state transition on a target quote.
- **[InsQuoteService:priceLargeGroupRootItems](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservicepricelargegrouprootitems.htm&release=264.0.0&type=5)**  
    This service calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.
- **[InsQuoteService:priceRootItem](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__pricerootitem.htm&release=264.0.0&type=5)**  
    Use this service to calculate the price (and optionally, taxes and fees) for a target root item and its children under a Quote.
- **[InsQuoteService:recalculateRollupFormulas](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__recalculaterollupformulas.htm&release=264.0.0&type=5)**  
    Use this service to sum the price at the child or grandchild quote line item level and recalculates it to the parent quote line item level.
- **[InsQuoteService:removeCoverage](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__removecoverage.htm&release=264.0.0&type=5)**  
    Use this service in an OmniScript to remove a specified coverage, as per the product code, from the quote. You can use this service on multiple plans.
- **[InsQuoteService:updateQuoteLine](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteline.htm&release=264.0.0&type=5)**  
    Use this service to update items on the quote.
- **[InsQuoteService:updateQuotePlans](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteplans.htm&release=264.0.0&type=5)**  
    Use this service in an OmniScript to add, update, or upsert (add and update) either coverages or attributes for one or more Group Benefit plans across a quote. This service is designed to process only coverages under root products.