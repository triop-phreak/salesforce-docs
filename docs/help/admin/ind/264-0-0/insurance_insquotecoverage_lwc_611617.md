---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b67aa4563fd3fe7846eb0b2d222b037505a36f92e6d012f51685d1ff6a1c5afb
title: insQuoteCoverage Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquotecoverage_lwc_611617.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquotecoverage_lwc_611617.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4842810737427fd6eb577f59e403f2f706a7e283fa7e6f041819a3756778f4e0
description: This component shows users a coverage on a quote.
products:
  - Insurance
release: "264"
---
# insQuoteCoverage Lightning Web Component

This component shows users a coverage on a quote.

This component works for desktop and is mobile responsive.

Most quotes will include many instances of this LWC, one for each coverage on an insurance product. In the following screenshot, each red box contains one instance of **insQuoteCoverage**.

![insQuoteCoverage LWC Add button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquotecoverage_optionalcoverage_addbutton.png)

![insQuoteCoverage LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquotecoverage_withcallouts.png)

The **insQuoteCoverage** LWC displays:

1. An icon for the coverage
2. Coverage name
3. Premium price of the coverage
4. Attribute name (one or more)
5. Attribute value (one or more) (which may or may not be customizable by the user)
6. **Add**/**Remove** button (optional coverages only)

## What Users Can Do on this LWC

Users working on quotes can do the following actions on this LWC:

- Change attribute values
    
    Users can only do this on configurable attributes. These have a white background and might have a dropdown carat, radio buttons, or other controls.
    
    Non-configurable attributes have a gray background.
- Add optional coverages to the quote
    
    Look for any coverage with an **Add** button
- Remove optional coverages from the quote
    
    Look for any coverage with a **Remove** button

## What this LWC Does

**insQuoteCoverage** does a few things:

- Updates the quote line item when a user changes an attribute value
- Displays messages
- Makes changes to the UI that's displayed to optimize for mobile users

## Services Called by this LWC

**insQuoteCoverage** doesn't call any services.

## Other LWCs Used by this Component

**insQuoteCoverage** includes the following LWCs inside it:

- **pubsub**
- **utility**
- **insUtility**
- **insCoverage**
- **insAttributeCategory**