---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 038331718479c961ac914819656e24c67a6cec7e208e4577530e171aff0111aa
title: Create an Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_an_opportunity_612244.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_opportunity_612244.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce03029a077fe4eabdc752fc9839f2a3ee2aac155f1bcb3fc88c1a9ee256ecc
description: An opportunity represents a sale or pending deal. New business and some endorsement (mid-term adjustment) quotes are created from opportunities.
products:
  - Insurance
release: "264"
---
# Create an Opportunity

An opportunity represents a sale or pending deal. New business and some endorsement (mid-term adjustment) quotes are created from opportunities.

Opportunities are an integral part of the quoting process. An Opportunity must exist to create a quote. When an opportunity becomes a quote or policy, information from the opportunity moves forward to the quote or policy record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

An Opportunity is automatically generated when you create an Endorsement (Mid-Term Adjustment) quote. The new Opportunity generated has the same name as the Endorsement quote and the Opportunity type is set to Endorsement.

1. On the Opportunities tab, click **New**.
2. Enter the following required information:
    
    - **Price Book**: You cannot add products to a quote if there is no Price Book selected.
    - **Opportunity Name**: The name of the opportunity you're creating.
    - **Close Date**: The date on which you plan to close the opportunity.
    - **Stage**: The current stage of the opportunity.
    
    See [Opportunity Fields](https://help.salesforce.com/articleview?id=opp_fields.htm&amp;type=5) to learn more about the other available fields.
3. Click **Save**.

Once you have created an Opportunity, you can create a quote associated with that Opportunity.

To learn about quoting, see:

- [Single Root Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_single_root_quoting_612298.htm&release=264.0.0&type=5 "You can configure quotes directly in the Quote object, without any need to go through an OmniScript flow.")
- [Multi-Root Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_root_quoting_613315.htm&release=264.0.0&type=5 "Configure, navigate, and reprice complex quotes with multi-level insured item relationships and coverages with Vlocity Insurance multi-root quoting.")