---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dece7f2af4d6b2ab42ddb0cdd54a20473b1f88304e1611a84c65a8629178abc
title: Create a New Multi-Root Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_new_multi_root_quote_613380.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_multi_root_quote_613380.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d99f44e6dc72b37f74201dfffe45829a43a59be4b6109428ba8f7b44c715a465
description: To estimate how much a policy would cost, you use a quote. Multi-root quoting allows you to add more than one product to a quote.
products:
  - Insurance
release: "264"
---
# Create a New Multi-Root Quote

To estimate how much a policy would cost, you use a quote. Multi-root quoting allows you to add more than one product to a quote.

You can't start a new quote directly from the Quote object. Instead, start on the Opportunities object, because all quotes require an opportunity.

1. Go to the Opportunities object list view.
2. Select the Opportunity you want to create a quote for or [create a new Opportunity](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_opportunity_612244.htm&release=264.0.0&type=5 "An opportunity represents a sale or pending deal. New business and some endorsement (mid-term adjustment) quotes are created from opportunities.").
3. On the Quotes panel, click the carat or button for **New Quote**.
4. On the New Quote window, enter a **Quote Name**.
5. (Optional) Enter Information in the other fields on the **New Quote** window.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Don't enter a value into the Primary Root Item.
    
    Entering a value into this field causes a conflict that doesn't let you modify the quote on the Quote object.
6. Click **Save**.

When you click **Save**, you create a blank quote record. Add a product and insured parties or insured items to configure the quote to meet your needs.

[Configure a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_quote_612433.htm&release=264.0.0&type=5 "Once you have created a quote, you can configure it to provide your customer with exactly the coverage they need.")