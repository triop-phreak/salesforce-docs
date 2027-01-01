---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff754f8e04338673eb6aa0d4f7a34d1799321cc8fa83098a00b9dffd58d5cc44
title: Commercial Quote Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_commercial_quote_business_process_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 488273259cc055b5812acd4079887f5bf3a9e9f8b5535b262d8f1680151564a5
description: We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.
products:
  - Insurance
release: "264"
---
# Commercial Quote Business Process

We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.

You can create and modify quotes directly on the Quote UI, which is built with Lightning Web Components.

1. To create a quote, we **don't** start on the Quote page. Instead, we go to the Opportunities page and choose the Opportunity we're creating the quote for.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
    
    1. Click into the **Pricebook** field.
    2. Enter Standard and click the magnifying glass to search for the Standard Pricebook.
    3. Choose **Standard Pricebook**.
    4. Click **Save**.
2. From the Related Panel, click **New Quote**.
    
    If you don't see this option in your opportunity, check if your opportunity is linked to a business account.
    
    ![The opportunity UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-9d06ba15-01de-cd02-0800-65b7dafd4806-en.png)
3. Select **Quote** and click **Next**.
    
    ![The New Quote window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-9185c2ec-bd18-2aa9-cd4d-23b1d9d74b2e-en.png)
4. To enter product details on quote record, click **Add Product**.
    
    ![The Add Products button on the Quote UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-0bf1c5c8-6bb0-b15f-05c1-17177a48e44c-en.png)
5. Select **Commercial Auto** as product and click **Add**.
    
    ![The Add Products window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-30ce2663-2890-93ea-4773-21fe24f2a62a-en.png)
6. You can now add either building, or a business, or both to this quote and have them insured.
    
    To add the business you want to insure, click **Add Business**. Enter the business details and click **Save**. You see the business in your quote.
    
    ![The Add Business window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-669e0735-824e-03ff-0240-b37b56fc36d3-en.png)
7. To add the location of the building you want to insure, click **Add Location**. Enter location information and click **Save**.
    
    ![The Add Location window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-3e452308-2933-0bd8-c257-a00fde9802cf-en.png)
8. To add vehicles as child item for location, click **Add Vehicle**.
    
    ![The Add Vehicle button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-a3ece037-519c-0ce8-220f-f33c9a7850bf-en.png)
9. The vehicle appears in your quote. Enter vehicle details.
    
    ![The Add Vehicle window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-2ef03061-5b25-e623-423b-f54ab5e723d1-en.png)
10. After configuring all your coverages, click **Rate Now**.
    
    Using the rating procedure defined for Commercial Auto, it returns a Total premium with any applicable taxes and fees.
    
    ![The Rate Now button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-180d74ce-b89c-0f38-d04d-1ce61240f0b7-en.png)