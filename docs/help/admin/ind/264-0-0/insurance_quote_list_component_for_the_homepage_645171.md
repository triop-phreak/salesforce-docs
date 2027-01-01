---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4e78d76271c0a0ceec8789819f00f3d1411928e19dabacb544e875e770bb048
title: Insurance Quote List Component for the Homepage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_quote_list_component_for_the_homepage_645171.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_quote_list_component_for_the_homepage_645171.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0486fdac2decea1b721693fb6e211e365e2e783a3c6f7e7ca824278dc8c56117
description: Your brokers need to see the quotes they're working on in list form. This component displays that list.
products:
  - Insurance
release: "264"
---
# Insurance Quote List Component for the Homepage

Your brokers need to see the quotes they're working on in list form. This component displays that list.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: **insQuoteListCard**
- LWC: **cfInsQuoteListCard**
- Master label: **Insurance Quote List**

This component is optimized for desktop only.

This component uses the Lightning design system. Newport isn't supported.

Here's what the Quote List component looks like when it's rendered in the Broker site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agent_homepagequotelist.png)

The parts of this component are:

1. Buttons that let your users sort the quotes.
2. Menu that lets users filter the quotes.
3. Line item for each quote.
4. Quote name link.

## What Your Users Can Do on this Component

Users can do a bunch of things on this component:

- Sort the quotes in the list
- Filter the quotes in the list
- Click the quote name or icon to see a few key details about the quote
- Click the link below the quote name to open the quote's page

## What this Component Does

This component calls an Omnistudio Data Mapper to populate a list of quotes created by the broker who's logged in to the site.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agent_homepagequote_fc.png)

Here's what the FlexCard for this component looks like:

1. **insRecordListTable**
    
    This LWC displays the list of quotes and related controls in this component.

## Data Sources Called by this Component

This component calls the **InsGetQuoteByProducer** Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview