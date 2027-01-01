---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba2fb21f9973e305efcafef07f99ea82d2e171a2adcdba9335a3c949bca0acb
title: Insurance Quote Record Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_record_header_645467.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_record_header_645467.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8efafd129ee31313fc734fd800b429c1615ef97bc7b9ea369c4d40e65ff388d5
description: This component shows brokers a snapshot of data about the quote they're looking at. This info can help them get a quick idea of the status of the quote, including the quote status and the date the quote expires.
products:
  - Insurance
release: "264"
---
# Insurance Quote Record Header

This component shows brokers a snapshot of data about the quote they're looking at. This info can help them get a quick idea of the status of the quote, including the quote status and the date the quote expires.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: **insQuoteHeader**
- LWC: **cfInsQuoteHeader**
- Master Label: **Insurance Quote Record Header**

This component is optimized for both desktop and mobile.

This component uses the Lightning design system. Newport isn't supported.

Here's what the Quote Record Header component looks like when it's rendered in the Broker site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_quoterecordheader.png)

The parts of this component are:

1. A Google Map reference to the location of the account.
2. The name of this quote.
3. The account name attached to this quote.
4. The expiration date of this quote.
5. The opportunity name attached to the quote.
6. The total premium quoted.
7. The quote number of this quote.
8. Status of this quote.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agent_quoteheader_fc.png)

1. **insRecordHeader** Custom LWC
    
    This LWC structures data pulled from the record by the data source and adds the weather component from Google.

## Data Sources Called by this Component

This component calls an Integration Procedure named **InsRecordHeaderQuote\_getDetails**.

If you want to change what data is pulled into the Insurance Quote Record Header, you can open and make changes to this Integration Procedure.

This Integration Procedure comes out of the box with Vlocity Insurance.

The JSON output of this Integration Procedure looks like this:

```
{
    "recordImage": "https://url.to/companylogo.jpg",
    "recordName": "Edge Communications",
    "fallbackIcon": "standard:account",
    "backgroundImage": "https://maps.googleapis.com/maps/api/staticmap?center=Salesforce%20Tower&size=400x300&key=API_KEY",
    "fields": {
        "Address": "123 Front St. San Francisco, CA 94040",
        "Lead Agent": "Aaron Smith",
        "Client Phone": "(512) 757-6000",
        "Total Premium": "$3,100.00",
        "Total Commission": "$425.00"
    },
    "status": {
        "value": "Active",
        "fontColor": "#0070d2",
        "backgroundColor": "#b0c4df"
    }
}
```

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview