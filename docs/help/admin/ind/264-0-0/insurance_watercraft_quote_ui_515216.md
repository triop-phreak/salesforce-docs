---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 282b1e9084fa7cdd22d58777df76f7a5e288ca3d906ef55b7c2f5e5a10e5518e
title: Watercraft Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_watercraft_quote_ui_515216.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_quote_ui_515216.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 884130d998d870a9a6ca28f44134c6f8b6fd1b91035ab833e60ba941a1d517c5
description: Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.
products:
  - Insurance
release: "264"
---
# Watercraft Quote UI

Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

1. To create a new quote, do not go to the Quote page. Instead, go to the Opportunities page and choose the Opportunity you're creating the quote for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
2. On the right pane, in Quotes, click the carat and choose New Quote.
3. Select **Quote** for all Auto quotes and click **Next**.
4. On the New Quote: Quote window, enter a name for this quote, then click **Save**.
    
    Do not enter any other information here. Any info you enter here will mess up your quote as you create it on the Vlocity Quote UI.
5. Now, navigate to the Quote page. On the Quote list view, choose the quote you just created.
6. On the quote, click **Add Product** to start building the structure of your quote based on a product model.
7. Choose the **Marine** product and click **Add**.
8. Click the **Marine** bar to configure policy-level coverages.
9. You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
10. After you've finished configuring policy-level coverages, you can add a vessel. Click **Add Vessel**.
    
    The Vessel appears under the Marine insurance product.
11. Click the **Vessel** bar to open all the coverages for this vessel.
    
    You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
12. After you've configured coverages for the vessel, you can click **Rate Now** on Marine.
    
    Insurance uses the rating procedure defined for Marine, and returns a Total premium with any applicable taxes and fees. It also includes the price for the vessel and prices for each coverage.
    
    You can add multiple vessels to a quote. Insurance uses the multi-instance product model to correctly rate the quote.