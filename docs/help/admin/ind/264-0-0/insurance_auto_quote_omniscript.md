---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19d6634199b8e460a3c5661bbbbd3910f6bd4255ebf022d9a6464cd146f0e0da
title: Auto Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_quote_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_quote_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a26665eb9e20b1c1b18e7e0a87154a3276a5a9258666cc856a882e26c594f76
description: Look under the hood of the Auto quote process with details of the quote OmniScript.
products:
  - Insurance
release: "264"
---
# Auto Quote OmniScript

Look under the hood of the Auto quote process with details of the quote OmniScript.

For details of the quoting flow for Commercial Auto products, see the [Commercial quoting flow](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.").

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

The name of the auto quote OmniScript is:

- List name: **auto/Quote**
- OmniScript Name: **Auto Quote**

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    For use by brokers and agents
- Interaction Console (Lightning)
    
    Internal insurance agent
- Vlocity Admin Lighting Experience (Newport)
    
    - Internal insurance agent
    - Vlocity admin

The Auto Quote OmniScript calls two other OmniScripts. The first of these is the ReusableDriverInput OmniScript.

The second OmniScript called by the Auto Quote OmniScript is the ReusableVehicleInput OmniScript. I

## How It Works

This section describes how someone who goes through the Auto Quote OmniScript to create a quote will see and interact with it.

The Auto Quote OmniScript starts with an intro page:

![Illustrates the intro page for the Auto Quote OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos1.png)

First, we gather information about the driver(s) who'll be insured. The fields in the form correspond to attributes in the insured party spec in the product model.

You can click AutoFill to fill out data quickly to test and learn about this flow.

The Policy Start Date defaults to today's date.

![Illustrates the screen to enter user details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos2.png)

In addition to basic info about each driver, we ask a couple of questions that could lead to a discounted rate. These questions also correspond to attributes on the insured party spec.

![Illustrates the screen to determine discounts, if any.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos3.png)

The next step gathers information about the vehicle(s) to be insured. The fields and choices here correspond to attributes on the insured item spec in the product model.

This OmniScript integrates with the Kelly Blue Book service, which takes in some of the data the user enters here and returns an estimated value (price) for the vehicle.

![Illustrates the screen to enter vehicle details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos_vehicles.png)

After all the info about drivers and vehicles is complete, the OmniScript merges the insured items and insured parties with an integration procedure. Then it transforms the data to get it into the right format for the InsProductService:getRatedProduct service to use.

The insOsMultiInstanceGrandchildren Vlocity Lightning Web Component calls this service, then returns the rated insurance product. The user sees each vehicle, with the quoted price.

![Illustrates the screen to configure coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos4.png)

On this page, users can open each vehicle and configure attribute values on coverages. Each time a user changes an attribute value, the quoted price for the vehicle is dynamically updated.

![Illustrates the screen to configure individual coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos5.png)

Still on the same page, users can select (and deselect) optional coverages.

![Illustrates the screen to configure optional coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos6.png)

At the bottom, this page shows the total price for the quote. The price changes dynamically every time the user makes a change to an attribute value or an optional coverage.

![Illustrates the total price for the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos7.png)

After you've finished, the OmniScript uses the InsQuoteService:createUpdateQuote service to generate a quote.

Finally, it displays a quote confirmation, which includes the quoted premium price.

![Illustrates the quote confirmation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteos8.png)

## What's In It

The Auto Quote is LWC Enabled.

This is the complete structure of the Auto Quote OmniScript:

![Illustrates the Auto Quote OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquote_osstructure.png)

Here's a look at each component of the Auto Quote OmniScript, including the component type, the purpose of the component, and what the component calls:

1. Set Defaults
    
    - Component type: Set Values
    - What it does: Sets default values
    - Calls: None
2. getContextType
    
    - Component type: Data Mapper Extract Action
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