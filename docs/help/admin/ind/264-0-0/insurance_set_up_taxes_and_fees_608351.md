---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0601b9c436dce2e89dd97d7317acf4c144070b0a15527fed41203dddc181813b
title: Set Up Taxes and Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_taxes_and_fees_608351.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_taxes_and_fees_608351.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10516f48740def03d5eeb12556ba6094785c20d5b85a5605a66d126fcd42fd4c
description: Set up taxes and fees directly on the Tax and Fee (price list) object, then attach them to root products and child specs. Or set up a new tax or fee from the Taxes and Fees tab on the root product or child spec page. Both methods save the data in the Tax and Fee object.
products:
  - Insurance
release: "264"
---
# Set Up Taxes and Fees

Set up taxes and fees directly on the Tax and Fee (price list) object, then attach them to root products and child specs. Or set up a new tax or fee from the Taxes and Fees tab on the root product or child spec page. Both methods save the data in the Tax and Fee object.

1. From the App Launcher, open **Taxes and Fees.**
2. On the Taxes and Fees list view, click **New**.
3. Enter information into these fields:
    
    - **Name**
    - **Code**
    - **Active**
        
        Leave this box selected unless you need to make this tax or fee inactive (unavailable to Vlocity services).
    - **Amount**
        
        Enter an amount if this fee or tax will always be the same amount.
    - **Effective From**
        
        Enter the date you want this tax or fee to go into effect. Vlocity Insurance use this date as the effective date for the tax or fee. Some services filter available taxes and fees based on this date.
    - **Effective Until**
        
        The date when this tax or fee will expire and no longer be available to Vlocity Insurance services.
    - **Currency Code**
        
        The currency code this tax or fee will be calculated in. Enter the three-letter code, not the symbol.
    - **Parent Price List**
        
        Enter a value only if you've created a hierarchy of tax and fee prices in the Salesforce price list object.
    - **Sequence**
    - **Price Book**
        
        Enter a value only if you use the Price Book feature of Salesforce to create a hierarchy of taxes and fees.
    - **Jurisdiction Id**
        
        Enter the jurisdiction Id for this tax or fee, such as a state, state-county, or state-city.
        
        Vlocity Insuranceservices query for jurisdiction Ids to narrow down taxes and fees that can apply to rated products.
    - **Percent**
        
        Enter a value only if you're using percentage as the way this tax or fee is calculated.
    - **Procedure Formula**
        
        Enter a formula to calculate the tax or fee amount.
    - **Procedure Name**, **Procedure Source Mapping**
        
        For **Procedure Name**, enter the name of the calculation procedure or Integration Procedure you're using to calculate this tax or fee. For **Procedure Source Mapping**, enter the name of the output from this calculation procedure or Integration procedure.
        
        All of a product’s attributes are available to include in tax and fee calculations.
        
        If you’re using an Integration Procedure, you typically add a remote action that calls the service that calculates the tax or fee. Then you add the Integration Procedure to a product. After the product is added to a quote or policy, the user clicks **Rate Now**, and the Integration Procedure calculates the tax or fee.
        
        Leave these fields blank if you're using an Amount or Percent for this tax or fee.
    - **Refundable**
        
        Select this option if this tax or fee can be refunded.
    - **Type**
    - **Rating Type**
4. Click **Save**.