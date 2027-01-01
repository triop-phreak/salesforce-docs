---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffa043ea27721f8d6e6f4cac03c3cd93b4fe0c2ccf9816513e1ddd561db4ca59
title: How Auto Quote OmniScript Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_auto_quote_omniscript_works_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_auto_quote_omniscript_works_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff56a46c3d80dea454601a879287f11d2efc1c523590c18d9f9d62948d2c0a4f
description: This section describes how someone who goes through the Auto Quote OmniScript to create a quote will see and interact with it.
products:
  - Insurance
release: "264"
---
# How Auto Quote OmniScript Works

This section describes how someone who goes through the Auto Quote OmniScript to create a quote will see and interact with it.

The Auto Quote OmniScript starts with an intro page:

![Illustrates the Introduction screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-c1e81a7d-0410-be64-81d5-d8b92f232795-en.png)

First, we gather information about the driver(s) who'll be insured. The fields in the form correspond to attributes in the insured party spec in the product model.

You can click AutoFill to fill out data quickly to test and learn about this flow.

The Policy Start Date defaults to today's date.

![Illustrates the Tell Us About Yourself screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ad36e5a2-4e65-30c2-3293-48407530c5db-en.png)

In addition to basic info about each driver, we ask a couple of questions that could lead to a discounted rate. These questions also correspond to attributes on the insured party spec.

![Illustrates the Discounts screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5cacb03f-9661-85f7-9204-948863d0721a-en.png)

The next step gathers information about the vehicle(s) to be insured. The fields and choices here correspond to attributes on the insured item spec in the product model.

This OmniScript integrates with the Kelly Blue Book service, which takes in some of the data the user enters here and returns an estimated value (price) for the vehicle.

![Illustrates the Vehicles screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-2002550e-7f8d-3661-ee42-527a5b6554c9-en.png)

After all the info about drivers and vehicles is complete, the OmniScript merges the insured items and insured parties with an integration procedure. Then it transforms the data to get it into the right format for the InsProductService:getRatedProduct service to use.

The insOsMultiInstanceGrandchildren Vlocity Lightning Web Component calls this service, then returns the rated insurance product. The user sees each vehicle, with the quoted price.

![Illustrates the Configure screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-731185bf-25e6-bd81-4551-eab44c76c019-en.png)

On this page, users can open each vehicle and configure attribute values on coverages. Each time a user changes an attribute value, the quoted price for the vehicle is dynamically updated.

![Illustrates the Configure screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-07d4eeae-6508-3f94-50c0-58772fda22c6-en.png)

Still on the same page, users can select (and deselect) optional coverages.

![Illustrates the Optional Coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-60b913d1-e6e2-a4d9-3bce-9d793ceb6ccf-en.png)

At the bottom, this page shows the total price for the quote. The price changes dynamically every time the user makes a change to an attribute value or an optional coverage.

![Illustrates the Price.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-bf33c30e-b6f5-0950-f757-fb6896aa0eba-en.png)

After you've finished, the OmniScript uses the InsQuoteService:createUpdateQuote service to generate a quote.

Finally, it displays a quote confirmation, which includes the quoted premium price.

![Illustrates the Confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-07fd90c0-3f13-f62c-de92-4e6497299a3f-en.png)