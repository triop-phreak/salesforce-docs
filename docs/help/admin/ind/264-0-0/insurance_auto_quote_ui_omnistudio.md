---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1a2b9f21f7bc5ecf99221bea4e55d717a081ae71416e693a2d6026fa9271d44
title: Auto Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_quote_ui_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_quote_ui_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62aa16c18fc1caff9c8817f8c424bbd569aaf624ea6dcbe75d3da591e70f49fd
description: Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.
products:
  - Insurance
release: "264"
---
# Auto Quote UI

Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.

For details of the quoting flow for Commercial Auto products, see the [Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_omnistudio.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.").

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

1. To create a new quote, do not go to the Quote page. Instead, go to the Opportunities page and choose the Opportunity you're creating the quote for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Before you create a quote on an Opportunity, go to the Details tab and make sure that the Opportunity has a pricebook assigned.
    
    If the Opportunity doesn't have a pricebook:
    
    1. Click into the Pricebook field.
    2. Enter Standard and click the magnifying glass to search for the Standard Pricebook.
    3. Choose Standard Pricebook.
    4. Click Save.
2. On the right pane, in Quotes, click the carat and choose New Quote.
    
    ![Illustrates the Opportunities page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-784af532-5339-da6f-6a7f-3283e9dfd833-en.png)
3. Select **Quote** for all Auto quotes and click **Next**.
    
    ![The New Quote window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-dfc0ba16-f213-97dc-60d4-5dd072743154-en.png)
4. On the New Quote: Quote window, enter a name for this quote, then click **Save**.
    
    Do **not** enter any other information here. Any info you enter here will mess up your quote as you create it on the Vlocity Quote UI.
    
    ![Illustrates the location of the Quote Name field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-64a08993-90da-f71a-7d94-7899e38fb3a0-en.png)
5. Now, navigate to the Quote page. On the Quote list view, choose the quote you just created.
    
    ![Illustrate the All Quotes view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-2364a464-4e1f-2bd3-35a5-14097af98bb1-en.png)
6. On the quote, click **Add Product** to start building the structure of your quote based on a product model.
    
    ![The Add Products button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-971a361f-2e52-4bb3-b2f1-f224b6a49483-en.png)
7. For this quote, we chose the Multi Auto product. The Total is $0 and colored red because it hasn't been rated yet. But we're not rating this quote yet.
    
    Click **Add Vehicle** to add a car to this quote.
    
    ![The Add Vehicle button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5f0e0c4a-5c49-9c09-dfb0-e0c70d7342ed-en.png)
    
    In the Auto line of business, we've integrated an OmniScript and extended our out-of-the-box Lightning Web Component to hook the OmniScript up to the Add Vehicle Button. (Out of the box, Vlocity Insurance provides a standard form connected to this button.)
    
    This OmniScript connects to Kelly Blue Book to provide the Estimated Value of vehicles automatically.
8. All the fields and selections on this form correspond to attributes on the Vehicle insured item spec in the product model.
    
    Fill out the form and click **Next**.
    
    ![Illustrates the Your vehicle details window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-6bb13c27-efc8-f3da-9d25-5d49fc41295b-en.png)
9. The Vehicle appears as a child of the Multi Auto insurance product. Click the **Vehicle** bar to open all the coverages for this vehicle.
    
    You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
    
    ![Illustrates the Vehicle coverage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-455fce23-c2f7-d7e3-7675-ecf07c64a68e-en.png)
10. After you've configured coverages for the vehicle, you can click **Rate Now** on Multi Auto.
    
    ![Illustrates the Rate Now button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5b289497-1497-07ef-ad3d-7061655b9026-en.png)
    
    Vlocity uses the rating procedure defined for Multi Auto, and returns a Total premium with any applicable taxes and fees. It also includes the price for the vehicle and prices for each coverage.
    
    ![Illustrates the coverage for each vehicle on the quote.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-304f5a9c-d310-a9e3-2900-7b044820bf43-en.png)
11. Next, add drivers to your vehicle. Click the carat under the Vehicle and choose **Create New**.
    
    ![Illustrates the Add Driver button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ec2e7c45-057b-42db-ae72-0ecc67a86d4d-en.png)
12. The Add Auto Driver form comes standard with the Vlocity Insurance Lightning Web Components.
    
    Fill out the form and click **Save**.
    
    ![Illustrates the Add Auto Driver window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e1c141f1-ec90-4d97-df91-32c8e4726f74-en.png)
13. Drivers are added as children of the Vehicle, and grandchildren of the Multi Auto insurance product.
    
    Click **Rate Now** after you've added all the drivers to the vehicle. The rating procedure returns prices with the driver information included.
    
    ![The coverages tab on the Quote page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-473b9c75-d040-bf47-c2df-2a455a2ec912-en.png)
    
    You can add multiple vehicles to a quote, and you can add different drivers to each vehicle. Vlocity uses the multi-instance product model to correctly rate the quote.