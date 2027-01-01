---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc85de904affdfa50f9543159c3f1b4ef032392b9577e8c756f8e895b2a19893
title: Property Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_property_quote_ui_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_property_quote_ui_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1afdf2ae904f39c039bb2213cac35595d8d8f00addbc8203b703c7557da20f28
description: Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.
products:
  - Insurance
release: "264"
---
# Property Quote UI

Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

1. To create a new quote, do not go to the Quote page. Instead, go to the Opportunities page and choose the Opportunity you're creating the quote for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
2. On the right pane, in Quotes, click the carat and choose New Quote.
    
    ![Illustrates the UI screen to create a quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteui_newfromopp.png)
3. Select **Quote** and click **Next**.
    
    ![Illustrates the screen to select the record type for the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoquoteui_newquotetype.png)
4. On the New Quote: Quote window, enter a name for this quote, then click **Save**.
    
    Do not enter any other information here. Any info you enter here will mess up your quote as you create it on the Vlocity Quote UI.
    
    ![Illustrates the screen to enter a name for the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_newquotedetails.png)
5. Now, navigate to the Quote page. On the Quote list view, choose the quote you just created.
6. On the **Coverages** tab of the quote, click **Add Product**to start building the structure of your quote based on a product model.
    
    ![Illustrates the screen to add products to a quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addrootproduct.png)
7. For this example, we've selected the **Homeowners** product. Click **Add**.
    
    ![Illustrates the list of products that can be added to the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addproductpage.png)
8. The Homeowners insurance product appears on the **Coverages** tab. The premium **Total** is $0 and colored red because it hasn't been rated yet. But we're not rating this quote yet. First we need to add an insured item. Click **Add Home**.
    
    ![Illustrates the product added the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addhome.png)
9. Enter details of the property you want to insure and click **Save**.
    
    All the fields and selections on this form correspond to attributes on the Home insured item spec in the product model.
    
    ![Illustrates the form to enter details of the property to be insured.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addhomedetails.png)
10. The Home appears as a child of the Homeowners insurance product. Click the **Homeowners (HO3)** bar to open all the coverages for this property. You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
    
    ![Illustrates the screen to configure coverages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_coverages.png)
11. After you've configured coverages for the vehicle, you can click **Rate Now**.
    
    Vlocity uses the rating procedure defined for Homeowners (HO3) and returns a Total premium with any applicable taxes and fees. It also includes the prices for each coverage.
    
    ![Illustrates the total premium for the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_ratedcoverages.png)
12. Next, add Scheduled Items to the home. These are specific types of valuables, such as Art and Jewelry. Click the carat under the home and choose **Create New**.
    
    ![Illustrates the option to add insured items to the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addscheduleditem.png)
13. The Add Scheduled Item form comes standard with the Vlocity Insurance Lightning Web Components.
    
    Fill out the form and click **Save**.
    
    ![Illustrates the screen to add details of the insured item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_addscheduleditemdetails.png)
14. Scheduled Items are added as children of the Home, and grandchildren of the Homewonwers insurance product.
    
    Click **Rate Now** after you've added all the scheduled items to the property. The rating procedure returns prices with the driver information included.
    
    ![Illustrates the screen with the option to rate the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_scheduleditemonhome.png)
15. The total premium is displayed for the quote. To email quote documents to the prospective customer, click **Quote Doc** on the Actions panel.
    
    ![The quote in the quote UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/propertyquoteui_quotedocs.png)
    
    Though the UI doesn't send a message, after you've clicked the button and the UI returns to this page, the email with the quote details has been sent to the email address that's listed in the opportunity we built this quote on.