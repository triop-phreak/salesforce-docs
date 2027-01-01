---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa906904c8cf3c9383dc46313837cd5bddcee16220d13a7e72b7736484ccd4ac
title: Insurance Quote Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_quote_details_614380.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_quote_details_614380.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baa6528dc00055ab639d38ce83916f7b54f406811f0298c22679142d693a6fef
description: The header information for a quote is populated by the InsQuoteService:createUpdateQuote service. You can see it in the Quote object's Details tab.
products:
  - Insurance
release: "264"
---
# Insurance Quote Details

The header information for a quote is populated by the InsQuoteService:createUpdateQuote service. You can see it in the Quote object's Details tab.

The Quote Details field set is used by the Vlocity Insurance services that pull data, such as [InsQuoteService:getQuoteDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON."). You can extend this field set with custom fields, and the services pull them along with the standard field set data. You don't have to modify the services.

These are the fields that Vlocity does important stuff with:

- Quote Name
- Quote Number
- Term
    
    The length of the policy.
- Standard Premium
    
    The premium as rated by the Vlocity rating engine. This might not be for the same term that this quote is written for.
- Total Premium for Term
    
    The total premium for the term the quote is written for.
- Monthly Premium
    
    The total premium for the quote's term divided into monthly increments.
- Effective Date
    
    The date the quoted policy would go into effect. Used to calculate premiums.
- End Date
    
    The date the quoted policy ends. Set this for custom terms only.
- Total Tax Amount
- Total Fee Amount
- Total Amount
    
    Total Price + Total Taxes + Total Fees
- Total Adjustment Amount
    
    The amount adjusted by an underwriter, if applicable.
- Total Price
    
    The total price of the policy, including total term premium and total (underwriting) adjustments.
    
    Total Amount + Total Adjustment Amount
- Total Sum Insured
    
    The total amount of insurance this quote provides for the insurance customer.
    
    Sums the total sum insured of all quote line items to get this value.
- Calculated Price Data
    
    JSON output of the rating for single-root, single instance products.
    
    We populate calculated price data in each root line item for multi-root use case. Multi-root products and multi-product (like multi-auto) populate these JSONs on the quote line items.
- Census
    
    CensusId used by this quote. Set this for any group insurance quote.
- Rate Type
    
    Age or Composite are the most common values used by Vlocity Health, and are honored by Vlocity. This value gets used downstream when a contract gets created for a group health plan. You can extend this field to use other values if needed.
- Primary Root Item
    
    Used to designate a primary root item in multi-root quotes.
- Primary Quoted Product
    
    A formula field that's calculated and populated based on the data in the Primary Root Item field.
    
    For single root cases, we populate this field with the PrimaryRootItemId value.