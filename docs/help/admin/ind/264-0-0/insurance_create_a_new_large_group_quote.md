---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f11897763601bfcb0aa93a744c821851d811cc9db9baba6bd120078af77e468
title: Create a New Large Group Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_new_large_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_large_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62291fb84cb7b1a80a407bcdb1b8180824b6afac7a1b77dab5b7d6f79eb34b0b
description: To estimate how much a large group policy would cost, you use a quote.
products:
  - Insurance
release: "264"
---
# Create a New Large Group Quote

To estimate how much a large group policy would cost, you use a quote.

All quotes begin as opportunities. To create a quote, start from an Opportunity record.

1. Go to the Opportunities list view.
2. Select the opportunity you want to create a quote for or create an opportunity.
3. On the Quotes panel, click the carat or button for New Quote.
4. Select Large Group Quote in the New Quote dialog box that appears, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The quote record types and their associated pages and LWCs are customizable and configurable.
5. On the New Quote window, enter a **Quote Name**.
6. (Optional) Enter other quote information.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important Don't enter a value into the Primary Root Item. Entering a value into this field causes a conflict that doesn't let you modify the quote on the Quote object.
7. Save the quote. When you click Save, you create a blank quote record. To configure the quote to meet your needs, add a plan.