---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 458bb232e6ada586268fe486fd8020e55de3f94464c86120e3815aa2ab96d404
title: Add Optional Coverage Eligibility Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_optional_coverage_eligibility_rules_607720.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_optional_coverage_eligibility_rules_607720.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbf4a330178e65debbed964f6d89cbb73e360ab206465238e8202636f0301e84
description: When an optional coverage eligibility rule is invoked, the customer or agent sees only the available insurance products that meet this rule (that is, when the rule returns true).
products:
  - Insurance
release: "264"
---
# Add Optional Coverage Eligibility Rules

When an optional coverage eligibility rule is invoked, the customer or agent sees only the available insurance products that meet this rule (that is, when the rule returns true).

In this example of an optional coverage eligibility rule, a small business insurance plan includes an optional coverage for business property. To be eligible for this optional coverage, the business property must be worth less than $1,000,000. The eligibility rule for this coverage looks like this:

BP.limitBusProperty < 1000000

The following services used in OmniScripts and Integration Procedures run optional coverage eligibility rules.

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
    
    Runs these rules by default. No need to set any remote options.
- [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    
    Set `runEligibility` = `true` to run optional coverage eligibility rules.
- [InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")
    
    Runs these rules by default. No need to set any remote options.

Optional coverage eligibility rules are also run on the Quote UI when you:

- Add an insured item.
- Edit an insured item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

When you enter expressions into optional coverage rules, you'll see `isSelected` appear in the type-ahead for all five kinds of rules.

But `isSelected` is only evaluated on validation rules.

1. On the insurance product page, click **Coverages**.
2. Find the coverage you need to add an eligibility rule to. Make sure that **Optional** is selected.
3. Select **Eligibility Rules**.
4. In the Expression field, enter a formula to create your eligibility rule or rules.
    
    The syntax for eligibility rules is:
    
    <productCode.attributeCode> <operator> < literal and/or function>
    
    To enter more than one eligibility rule, use `AND` or `OR` to separate the rules.
5. (Optional) Enter a note about this rule to tell other Vlocity administrators about this rule. Click the bubble icon and enter text. The note saves automatically.
6. Click **Save**.