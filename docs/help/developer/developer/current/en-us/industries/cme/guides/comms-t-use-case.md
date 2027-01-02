---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8c12c6bb1669a7b011fa9eaae8ea4067c52ca631a8636b99ee99ddf1757a38a
title: Use Case for Basket Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-use-case.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-use-case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bc0afd18bd0dc14c77e2f44b9b2d57fc537fca25a873e6f5246843b883d3c1f
products:
  - Industry Solutions
---
# Use Case for Basket Configuration

You can configure a Wireless Mobile product offer and apply a promotion for monthly data. The promotion for monthly data is defined as having two price adjustments:

- $10 off per month for accounts that are identified as Platinum Members.

- $5 off per month for accounts that are identified as Gold Members.

When you apply the promotion for data to the Wireless Mobile product offering, there is a context eligibility rule that determines if the user’s account is Platinum or Gold to determine the correct price adjustments ($10 off or $5 off). You can override a price for a child item based on the bundle you configure.

For example, you can configure the Wireless Mobile product bundle and set the child item quantity from 0 to 1 to indicate that the subscriber is interested in that child item, in this case, the monthly data plan. When adding the monthly data plan to the Wireless Mobile product bundle, you can set the Override Price that is conditionally applied based on a context eligibility rule:

- Child Items NRC = 10, MRC = 0 for Accounts that are identified as Platinum.

- Child Items NRC = 5, MRC = 0 for Accounts that are identified as Gold
