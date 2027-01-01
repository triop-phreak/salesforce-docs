---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2ff4ab64778f497e6e175761269f58976ead9e05fcebf2c0c13a9478dc8d65
title: Commercial Quote Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_commercial_quote_business_process_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8191784a1797c79b2588fe8f2db5e2202e6a6c21fa41accd42f4eb3a581cfb10
description: We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.
products:
  - Insurance
release: "264"
---
# Commercial Quote Business Process

We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.

You can create and modify quotes directly on the Quote UI, which is built with Lightning Web Components.

1. To create a quote, we don't start on the Quote page. Instead, we go to the Opportunities page and choose the Opportunity we're creating the quote for.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
2. From the Actions Panel, click **Commercial Quote**.
    
    If you don't see this option in your opportunity, check if your opportunity is linked to a business account.
3. Enter quote details and click **Next**.
4. Select a plan to add it to your quote and click **Next**.
5. That's it! Your quote is ready. To proceed with rating your quote, click **View Quote**.
6. You can now add either building, or a business, or both to this quote and have them insured.
    
    To add the location of the building you want to insure, click **Add Location**.
7. Enter location information and click **Save**.
8. The location appears in your quote. Now you can add a building to it by clicking **\+ Building** and then selecting **Create New**.
9. To add the business you want to insure, click **Add Business**.
10. Enter the business details and click **Save**. You see the business in your quote.
11. After configuring all your coverages, click **Rate Now**.
    
    Using the rating procedure defined for General Liability and returns a Total premium with any applicable taxes and fees.

- **[Commercial Quote OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_t_commercial_quote_omniscript_526722.htm&release=264.0.0&type=5)**  
    Commercial quoting is powered by the Commercial Quote OmniScript. It uses Rating Procedures, Integration Procedures, Omnistudio Data Mappers, LWCs, and FlexCards to create the guided flow.