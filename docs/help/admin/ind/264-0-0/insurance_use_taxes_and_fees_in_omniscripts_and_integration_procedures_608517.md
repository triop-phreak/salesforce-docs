---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c99a45ce7d4ac1252aa8426f9c4d1dc312ba63b03a7a97e8a4b494876b5f157a
title: Use Taxes and Fees in OmniScripts and Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_use_taxes_and_fees_in_omniscripts_and_integration_procedures_608517.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_use_taxes_and_fees_in_omniscripts_and_integration_procedures_608517.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 247c8ddaea126a750f91ac8bb4d7654608fa24faabe692e01e233c36ce1639b4
description: You can create specific OmniScripts and Integration Procedures to calculate taxes, fees, or both--separate from quoting or policy flows. You can also add tax and fee calculations to quote and policy flows.
products:
  - Insurance
release: "264"
---
# Use Taxes and Fees in OmniScripts and Integration Procedures

You can create specific OmniScripts and Integration Procedures to calculate taxes, fees, or both--separate from quoting or policy flows. You can also add tax and fee calculations to quote and policy flows.

To add tax and fee calculations to OmniScripts and Integration Procedures, you must create the tax and fee records, including the formula that our services will use to calculate the tax or fee.

Then you can add services to your OmniScripts and Integration Procedures that will retrieve the tax or fee record and use the formula to calculate the tax or fee on a quote or policy.

Vlocity Insurance services also account for the need to prorate taxes and fees, and to calculate refunds for taxes and fees when a policy is adjusted or canceled.

## Services That Calculate Taxes and Fees

These services just calculate taxes and fees:

- [InsQuoteService:calculateTaxesAndFees](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__calculatetaxesandfees.htm&release=264.0.0&type=5 "Use this service to calculate and save taxes and fees on a target quote.")
- [InsPolicyService:calculateTaxesAndFees](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__calculatetaxesandfees.htm&release=264.0.0&type=5 "Use this service to calculate and save taxes and fees on a target asset (policy).")

These services can calculate taxes and fees, or retrieve values for taxes and fees as part of what they do:

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
- [InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.")
- [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")
- [InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.")
- [InsPolicyService:getModifiedPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&release=264.0.0&type=5 "Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.")
- [InsPolicyService:removeInsuredItem](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&release=264.0.0&type=5 "Use this service to remove an insured item from an existing policy.")
- [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.")
- [InsPolicyService:prepareToCancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetocancelpolicy.htm&release=264.0.0&type=5 "Use this service to calculate the premium price difference before canceling a policy. The service prorates the premium, fee, and tax amounts, and calculates the premium, fee, and tax refund.")
- [InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5 "Use this service to cancel an existing insurance policy.")
- [InsPolicyService:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpolicydetails.htm&release=264.0.0&type=5 "Use this service to get the coverages, insured items, pricing, and other information for an existing insurance policy, including optional coverages that weren't selected.")
- [InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")