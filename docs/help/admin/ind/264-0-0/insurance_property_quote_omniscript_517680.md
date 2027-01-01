---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc0fa675d50b1f37fb6d74d94f75bcf1df99dae2a255fa72abc40142c432a888
title: Property Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_property_quote_omniscript_517680.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_property_quote_omniscript_517680.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95de420969f9e7cc4e050e8963b297fa453630e59530b4b50e4803451a64fe8
description: Look under the hood of the property insurance quote process with details of the quote OmniScript.
products:
  - Insurance
release: "264"
---
# Property Quote OmniScript

Look under the hood of the property insurance quote process with details of the quote OmniScript.

The property quote OmniScript is:

- Type: **property**
- SubType: **HomeQuote**
- OmniScript Name: **Homeowners Quote**

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    For use by brokers and agents
- Interaction Console (Lightning)
    
    Internal insurance agent
- Vlocity Admin (Newport)
    
    - Internal insurance agent
    - Vlocity admin

The Homeowners Quote OmniScript calls three other OmniScripts:

- CreatePersonAccountForQuote
- [QuoteProposal](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_proposal_omniscript_518099.htm&release=264.0.0&type=5 "For the lines of business that need documents that contain the details of a quote (rather than or in addition to showing the quote details on the UI), this OmniScript can create quote documents.")
- QuoteWrapUp

## How It Works

This section describes how someone who goes through the Homeowners Quote OmniScript to create a quote will see and interact with it. We'll go through this OmniScript step by step, as though we were a broker or an agent creating a quote for a potential customer.

This OmniScript starts out expecting an account number to be passed to it as input, so we use an existing account for Ernie Newcomb.

The Homeowners Quote OmniScript starts with an intro page.

After clicking **Next**, we enter address information about the property to be insured.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

You can click AutoFill on any page to fill out data quickly when you test this OmniScript.

The **Effective Date** defaults to today's date.

We enter more information about the property to be insured.

We enter information about the property's contents.

Now it's time to review the coverages, make changes to any of the values we need to, and add, remove, or modify values on optional coverages.

Finally, we confirm and (if needed) add to contact information.

The OmniScript calls a reusable OmniScript, QuoteProposal, and generates a PDF document that contains the details of the quote.

Lastly, this OmniScript calls the QuoteWrapUp OmniScript to conclude the quoting process. The UI displays the quote number, the total annual premium, and the date the quote expires.

## What's In It

The Homewoners Quote is LWC Enabled. It's also available in the new Visual Design Studio, so that's what the screenshot of the OmniScript structure shows.

This is the complete structure of the Homeowners Quote OmniScript:

![Illustrates the OmniScript structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquote_osstructure.png)