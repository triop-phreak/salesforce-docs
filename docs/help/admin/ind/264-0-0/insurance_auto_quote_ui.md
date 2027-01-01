---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7515184cefc48f3226332569622eb172f76ae4162d6efab5b05c367d9eb4c18a
title: Auto Quote UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_quote_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_quote_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b9ec9d14dd5feb6232c909c8b846237e5d41bbd3d6e4898338158046a488e7f
description: Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.
products:
  - Insurance
release: "264"
---
# Auto Quote UI

Follow a user-friendly workflow and create a quote from the Lex console, which is built with Lightning Web Components.

For details of the quoting flow for Commercial Auto products, see the [Commercial quoting flow](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.").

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
7. For this quote, we chose the Multi Auto product. The Total is $0 and colored red because it hasn't been rated yet. But we're not rating this quote yet.
    
    Click **Add Vehicle** to add a car to this quote.
    
    In the Auto line of business, we've integrated an OmniScript and extended our out-of-the-box Lightning Web Component to hook the OmniScript up to the Add Vehicle Button. (Out of the box, Vlocity Insurance provides a standard form connected to this button.)
    
    This OmniScript connects to Kelly Blue Book to provide the Estimated Value of vehicles automatically.
8. All the fields and selections on this form correspond to attributes on the Vehicle insured item spec in the product model.
    
    Fill out the form and click **Next**.
9. The Vehicle appears as a child of the Multi Auto insurance product. Click the **Vehicle** bar to open all the coverages for this vehicle.
    
    You can change attribute values on required coverages, and select any available optional coverages by clicking **Add**.
10. After you've configured coverages for the vehicle, you can click **Rate Now** on Multi Auto.
    
    Vlocity uses the rating procedure defined for Multi Auto, and returns a Total premium with any applicable taxes and fees. It also includes the price for the vehicle and prices for each coverage.
11. Next, add drivers to your vehicle. Click the carat under the Vehicle and choose **Create New**.
12. The Add Auto Driver form comes standard with the Vlocity Insurance Lightning Web Components.
    
    Fill out the form and click **Save**.
13. Drivers are added as children of the Vehicle, and grandchildren of the Multi Auto insurance product.
    
    Click **Rate Now** after you've added all the drivers to the vehicle. The rating procedure returns prices with the driver information included.
    
    You can add multiple vehicles to a quote, and you can add different drivers to each vehicle. Vlocity uses the multi-instance product model to correctly rate the quote.