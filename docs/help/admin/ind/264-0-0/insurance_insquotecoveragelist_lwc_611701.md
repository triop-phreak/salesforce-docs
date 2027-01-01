---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45d18bb6de4a1a0da25ad66aaf63e4c7b2c83936e3483ef8e6855bdf39c3633a
title: insQuoteCoverageList Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquotecoveragelist_lwc_611701.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquotecoveragelist_lwc_611701.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e7f3c8b2e13b986dda9ec1354759df0d3b5a61bc2e481cefd362acf0ae82614
description: This component displays all the coverages for a quote.
products:
  - Insurance
release: "264"
---
# insQuoteCoverageList Lightning Web Component

This component displays all the coverages for a quote.

This component works for desktop and is mobile responsive.

Here's what it looks like in the user interface.

![insQuoteCoverageList LWC elements highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insquotecoveragelist_800.png)

Here are details of what exactly users can see in this LWC:

1. An icon for the coverage
    
    Add images to the Files object on the product and that image appears as the icon
2. Coverage name
3. Premium price of the coverage
4. Attribute name (one or more)
5. Attribute value
    
    Hidden attributes don't show up here.

## What Users Can Do on this LWC

See all the coverages, their limits and deductibles for a quote.

## What this LWC Does

**insQuoteCoverageList** serves as a container for the different coverages.

## Services Called by this LWC

**insQuoteCoverageList** doesn't call any services.

## Other LWCs Used by this Component

- **insUtility**
- **insCoverageList**
- **insQuoteCoverage**