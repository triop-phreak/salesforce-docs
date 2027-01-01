---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f05c6561d9ba684fc58a0ec84f2a1fcb28f2d880675f4404780c33ffb5d45d7
title: Create a New Commercial Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_new_commercial_quote_613496.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_commercial_quote_613496.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f259e7fa8735b6841cb2980492608dfa69d48a967aac48f00259f6f5216f23
description: To estimate how much a commercial policy would cost, you use a quote.
products:
  - Insurance
release: "264"
---
# Create a New Commercial Quote

To estimate how much a commercial policy would cost, you use a quote.

You can't start a new quote directly from the Quote object. Instead, start on the Opportunities object, because all quotes require an opportunity.

1. Go to the Opportunities object list view.
2. Select the Opportunity you want to create a quote for or create a new Opportunity.
3. On the Quotes panel, click the carat or button for **New Quote**.
4. Select **Quote** in the New Quote dialog box that appears, then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The quote record types and their associated pages and LWCs are customizable and configurable.
5. On the New Quote window, enter a **Quote Name**.
6. (Optional) Enter information in the other fields on the **New Quote** window.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Don't enter a value into the Primary Root Item.
    
    Entering a value into this field causes a conflict that doesn't let you modify the quote on the Quote object.
7. Click **Save**.

When you click **Save**, you create a blank quote record. Add a product and insured parties or insured items to configure the quote to meet your needs.

[Configure a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_commercial_quote_613553.htm&release=264.0.0&type=5 "Once you have created a Commercial quote, you can configure it to provide your customer with exactly the coverage they need.")

#### See Also

- [Pricing Discount for Multiroot Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_pricing_discount.htm&language=en_US)