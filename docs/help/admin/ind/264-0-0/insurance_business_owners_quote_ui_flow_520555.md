---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e491cbb5a8cfa2f556651d59eb7ec4872e8f6196174924ed3336b94d8c32f03
title: Business Owners Quote UI Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_business_owners_quote_ui_flow_520555.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_quote_ui_flow_520555.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 366bcfab0b41fec0436d0cd403c3035d5c604b82ca77919f7c7f9c6c03ae4d55
description: You can create and modify quotes directly on the Quote UI (also called the Lex Console), which is built with Lightning Web Components.
products:
  - Insurance
release: "264"
---
# Business Owners Quote UI Flow

You can create and modify quotes directly on the Quote UI (also called the Lex Console), which is built with Lightning Web Components.

1. To create a new quote, we don't start on the Quote page. Instead, we go to the Opportunities page and choose the Opportunity we're creating the quote for.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
2. On the right pane of the **Opportunities** page, in the **Quotes** panel, click the carat and choose **New Quote**.
    
    ![Illustrates the screen to get a Business Owners quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/newquote.png)
3. On the **New Quote: Quote** window, choose **Quote**.
4. On the **New Quote: Quote** window, enter a name for this quote, then click **Save**.
    
    Do _not_ enter any other information here. Any info you enter here will mess up your quote as you create it on the Vlocity Quote UI.
    
    ![Illustrates the screen to enter quote information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/save.png)
5. Now navigate to the Quote page. On the Quote list view, choose the quote you just created.
    
    On the **Coverages** tab of the quote, click **Add Product** to start building the structure of your quote based on a product model.
    
    ![Illustrates the screen to add a product to the Business Owners quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/addprod.png)
6. For this example, we choose the Superior Business product. Click **Add**.
    
    ![Illustrates the screen to select a Business Owners product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/addprod.png)
7. The Superior Business product appears on the **Coverages** tab. The premium **Total** is $0 and colored red because it hasn't been rated yet. But we're not rating this quote yet. First we need to add an insured item.
    
    ![Illustrates the screen to add an insured item to the Business Owners quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/addprod1.png)
8. Click **Add smallBusiness**.
    
    All the fields and selections on this form correspond to attributes on the smallBusiness insured item spec in the product model.
    
    ![Illustrates the screen to add small business details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/addsb.png)
9. Fill out the form and click **Next**.
    
    The smallBusiness appears as a child of the Business Owners insurance product.
    
    ![Illustrates the Business Owners quote with the insured item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/addsb1.png)
10. Click the **Show Coverages** bar to open all the coverages for this property. You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
    
    ![Illustrates the screen to modify Business Owners coverage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/coverages.png)
11. After configuring coverages, click **Rate Now**.
    
    The workflow uses the rating procedure defined for Business Owners Policy and returns a Total premium with any applicable taxes and fees. It also includes the prices for each coverage.
    
    ![Illustrates the screen with the total premium.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/q/quotebop.png)
12. Finally, quote documents can be emailed to the prospective customer. Click **Quote Doc** on the **Actions** panel.
    
    After you've clicked the button you won't see the message being sent but rest assured that is! The email with the quote details is sent to the email address listed in the opportunity for this quote.
    
    ![Email quote documents](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/q/quoteemail.png)