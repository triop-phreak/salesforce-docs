---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9902afc5e15801c2992b1db69e9bf4f557af68c637f7a42463c5965cfd758c
title: What's in Auto Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_whats_in_auto_quote_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_whats_in_auto_quote_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb5fcadea120ba70b4ff801355552d402f3ec1448f2bab7b6dfa86e7f7d30fa0
description: The Auto Quote is LWC Enabled. It's built using LWCs you can learn about in.Insurance Lightning Web Component UI Development Kit
products:
  - Insurance
release: "264"
---
# What's in Auto Quote OmniScript

The Auto Quote is LWC Enabled. It's built using LWCs you can learn about in.Insurance Lightning Web Component UI Development Kit

This is the complete structure of the Auto Quote OmniScript:

![The OmniScript structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5f757bdf-a6e5-e619-7400-39ad02089513-en.png)

Here's a look at each component of the Auto Quote OmniScript, including the component type, the purpose of the component, and what the component calls:

1. Set Defaults
    
    - Component type: Set Values
    - What it does: Sets default values
    - Calls: None
2. getContextType
    
    - Component type: Omnistudio Data Mapper Extract Action
    - What it does: Extracts account Id, contact Id, and RecordType
    - Calls: auto\_ExtRecordType Data Mapper
3. readAccount
    
    - Component type: Data Mapper Extract Action
    - What it does: Extracts an account Id
    - Calls: auto\_ExtrPersAcctDetails\_QuoteOS Data Mapper
4. readProducer
    
    - Component type: Data Mapper Extract Action
    - What it does: Extracts a producer Id
    - Calls: auto\_ExtrProducer\_QuoteOS
5. intro
    
    - Component type: Step > Text Block
    - What it does: Shows users intro text about auto insurance
    - Calls: None
6. ReusableDriverInput1
    
    - Component type: OmniScript
    - What it does: Gathers information about each driver to be insured
    - Calls: auto/ReusableDriverInput OmniScript
7. ReusableVehicleInputNoServiceIntegration1
    
    - Component type: OmniScript
    - What it does: Gathers information about each vehicle to be insured
    - Calls: auto/ReusableVehicleInput
8. AutoInsuredItems
    
    - Component type: Integration Procedure Action
    - What it does: Merges the data about the drivers and vehicles
    - Calls: Auto\_MergeInsuredItems Integration Procedure
9. createUserInputs
    
    - Component type: Data Mapper Transform Action
    - What it does: Formats the data JSON so that the InsProductService:getRatedProducts service can take it as input and rate the insurance product(s)
    - Calls: auto\_TransForGetRatedProducts\_QuoteOS
10. configure > configureProduct
    
    - Component type: Step > Custom LWC
    - What it does: Provides a UI that lets the user configure the insured items, insured parties, and coverages on the rated product.
    - Calls: vlocity\_ins\_\_insOsMultiInstanceGrandchildren LWC
11. createUpdateQuote
    
    - Component type: Integration Procedure Action
    - What it does: Creates a quote record.
    - Calls: Auto\_CreateUpdateQuote Integration Procedure
12. deCryptQuote
    
    - Component type: Remote Action
    - What it does: Decrypts the data, if necessary.
    - Calls: decryptIfNecessary
13. readQuote
    
    - Component type: Data Mapper Extract Action
    - What it does: Extracts data from the quote record just created.
    - Calls: auto\_ReadQuote\_QuoteOS Data Mapper
14. confirmQuote
    
    - Component type: Step, which contains six components
    - What it does: Several things, listed step-by-step below
    - Calls: None at the Step level
    
    1. txtThankYou
        
        - Component type: Text Block
        - What it does: Posts text thanking the user for getting a quote
        - Calls: None
    2. quoteConfirm
        
        - Component type: Custom LWC
        - What it does: Displays information about the quote to the user
        - Calls: vlocity\_ins\_\_insOsConfirmation LWC
    3. txtUnderwritingReview
        
        - Component type: Text Block
        - What it does: Tells the user that an underwriter needs to review their information before a quote can be given.
        - Calls: None
    4. underwritingRules
        
        - Component type: Custom LWC
        - What it does: Runs the underwriting rules on the quote data to determine whether this quote needs to be reviewed by an underwriter.
        - Calls: insOsProductRulesReviewExtended LWC
    5. txtFooter
        
        - Component type: Text Block
        - What it does: Gives the user contact info for the insurer.
        - Calls: None
    6. viewQuote
        
        - Component type: Navigate Action
        - What it does: Lets the user navigate to see the full details fo the quote.
        - Calls: None