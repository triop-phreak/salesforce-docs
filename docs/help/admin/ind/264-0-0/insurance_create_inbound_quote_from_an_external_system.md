---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9eae31bab0582f7af868f4dc74a9e3ae87113a535e112e0cc5eca19cd1f5516
title: Create Inbound Quote from An External System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_inbound_quote_from_an_external_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_inbound_quote_from_an_external_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a63c990e4681b856cbd1d0be6c1dfc3538779f77541d111a35e54c447fd6c103
description: Use InsQuoteService:createUpdateQuoteFromExternal service to create a quote or update an existing quote with new information through an inbound API call from an external policy admin system.
products:
  - Insurance
release: "264"
---
# Create Inbound Quote from An External System

Use `InsQuoteService:createUpdateQuoteFromExternal` service to create a quote or update an existing quote with new information through an inbound API call from an external policy admin system.

**When:** This feature is available from Vlocity Insurance Winter '22.

**Why:** You can now integrate an external policy admin system with the Salesforce insurance platform.

**How:** You can use both the simplified or the normal quote json. Use the `[InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")` if you aren’t using the simplified json. To get the simplified JSON structure that the external system must map to, set these newly introduced parameters in the `[InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")` service:

- `isForExternal` = true
- `action` = submit or reprice