---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5cd749eae60fa10577f603fa0bbf2f9a3a4c2b457d91a1402e82884b8a4b5e7
title: Watercraft Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_watercraft_quote_omniscript_514997.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_quote_omniscript_514997.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eeed02c084a88ee94513fdc01c8f6bd10680e1900ac9436bf8814f3889c9b54
description: Look under the hood of the Watercraft quote process with details of the quote OmniScript.
products:
  - Insurance
release: "264"
---
# Watercraft Quote OmniScript

Look under the hood of the Watercraft quote process with details of the quote OmniScript.

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

The name of the watercraft quote OmniScript is:

- Type/SubType: **watercraft/multiVesselQuote**
- OmniScript name: **Marine - Multi Vessel**

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    For use by brokers and agents
- Interaction Console (Lightning)
    
    Internal insurance agent
- Vlocity Admin Lighting Experience (Newport)
    
    - Internal insurance agent
    - Vlocity admin

## How It Works

This section describes how someone who goes through the Marine Multi Vessel OmniScript to create a quote will see and interact with it.

The Marine Multi Vessel OmniScript starts with an intro page:

![Illustrates the introductory screen for the quoting workflow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/marinemultivesselquote1.png)

First, we gather information about the boats that will be insured. The fields in the form correspond to attributes in the insured item spec in the product model. In addition to basic info about each vessel, we ask questions that could have an impact on the rating. These questions also correspond to attributes on the insured item spec.

You can click **AutoFill** to fill out data quickly to test and learn about this flow.

The **Policy Start Date** defaults to today's date.

The next step gathers information about the marine operators who will be insured. The fields and choices here correspond to attributes on the insured party spec in the product model.

After all the info about vessels and the operator is complete, the OmniScript transforms the data to get it into the right format for the [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.") service to use. It also calls Omnistudio Data Mapper transform actions to create or update the relevant account record.

Next, the insOsMultiInstanceGrandchildren Vlocity Lightning Web Component calls the [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.") service and returns the rated insurance product. The user sees each vessel, with the quoted price.

On this page, users can open each vessel and configure attribute values on coverages. Each time a user changes an attribute value, the quoted price for the vessel is dynamically updated.

Still on the same page, users can select (and deselect) optional coverages.

At the bottom, this page shows the total price for the quote. The price changes dynamically every time the user makes a change to an attribute value or an optional coverage.

After you've finished, the OmniScript uses a Data Mapper transform action to transform the data into the right format for the [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.") service. Next, the OmniScript calls the [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.") service to generate a quote.

Finally, it displays a quote confirmation, which includes the quoted premium price.

## What's In It

The Marine Multi Vessel OmniScript is LWC Enabled.

Here's a look at each component of the Marine - Multi Vessel OmniScript, including the component type, the purpose of the component, and what the component calls:

1. ipGetQuoteContext
    
    - Component type: Integration Procedure Action
    - What it does: For the given account Id, extracts the context type. Context Id can be Person Account, Producer, or Business Account.
    - Calls: ins\_GetQuoteContext
2. readAccount
    
    - Component type: Data Mapper Extract Action
    - What it does: Extracts an account Id when the context type is Person Account.
    - Calls: wi\_ExtrPersAcctDetails\_QuoteOS
3. readProducer
    
    - Component type: Data Mapper Extract Action
    - What it does: Extracts a producer Id when the context type is Producer.
    - Calls: wi\_ExtrProducer\_QuoteOS
4. intro
    
    - Component type: Step > Text Block
    - What it does: Shows users intro text about auto insurance.
    - Calls: None
5. crafts
    
    - Component type: Step
    - What it does: Gathers information about the vessels to be insured. Includes various components that allow information to be entered in specific formats. Also includes the AutoFillVessels Set Values component to allow sample vessel details to be entered for test or demo purposes.
    - Calls: None
6. operator
    
    - Component type: Step
    - What it does: Gathers information about the operator to be insured. Includes various components that allow information to be entered in specific formats. Also includes the AutoFillOperator Set Values component to allow sample operator details to be entered for test or demo purposes.
    - Calls: None
7. transformInsuredItems
    
    - Component type: Data Mapper Transform Action
    - What it does: Formats the data JSON.
    - Calls: wi\_TransInsureditems\_QuoteOS
8. upsertPersAcctOppty
    
    - Component type: Data Mapper Post Action
    - What it does: Creates an account and an opportunity. This step is used when the corresponding person account doesn't already exist so both the account and the opportunity must be created.
    - Calls: wi\_PostPersAcctOppty\_QuoteOS
9. upsertPersOppty
    
    - Component type: Data Mapper Post Action
    - What it does: Creates an opportunity. This step is used when the corresponding person account already exists and only the opportunity must be created.
    - Calls: wi\_PostPersOppty\_QuoteOS
10. createUserInputs
    
    - Component type: Data Mapper Transform Action
    - What it does: Formats the data JSON so that the [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.") service can take it as input and rate the insurance product(s)
    - Calls: wi\_TransForPrice\_QuoteOS
11. configureCoverages > configureProduct
    
    - Component type: Step > Custom LWC
    - What it does: Provides a UI that lets the user configure the insured items, insured parties, and coverages on the rated product.
    - Calls: vlocity\_ins\_\_insOsMultiInstanceGrandchildren, which invokes the [AttributeRatingHandler:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.") service
12. transformtoQuote
    
    - Component type: Data Mapper Transform Action
    - What it does: Format the data JSON so that the [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.") service can take it as input and create the quote
    - Calls: wi\_TransForQuote\_QuoteOS
13. createQuote
    
    - Component type: Remote Action
    - What it does: Creates a quote record.
    - Calls: [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")
14. setStateTransition
    
    - Component type: Set Values
    - What it does: Sets the state of the policy based on the status field of the quote object.
    - Calls: auto\_ReadQuote\_QuoteOS Data Mapper
15. QuoteWrapUp1
    
    - Component type: OmniScript
    - What it does: Invokes rules and displays the quote details and confirmation message.
    - Calls: ins\_QuoteWrapUp