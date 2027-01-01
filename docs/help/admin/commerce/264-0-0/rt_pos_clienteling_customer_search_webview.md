---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1796be1aeb70175318f834e16f85f4de37962187896d98a910affeffd36b683
title: Configure Customer Search Webview in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_clienteling_customer_search_webview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_customer_search_webview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 261b1a60c3b684f59f59b1dff66946644e3a9f009c82d3b91934febcdf673506
description: Set up a URL deep link to access WebViews so you can create appointment booking services within the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Configure Customer Search Webview in Point of Sale

Set up a URL deep link to access WebViews so you can create appointment booking services within the Point of Sale (POS) app.

## Prerequisites

- POS App Build: 9.9.1 and later
- Platform Support: iPad & iPhone
- Offline Support: no
- Technical Requirements: merchant-provided URL to WebView

## Configure Customer Search Login Event in Point of Sale CMS

Set a customer login event in Point of Sale CMS to happen whenever a WebView loads.

### Configure Customer Login Event Name

Configure the customer login event that triggers as a WebView loads. The POS app uses this event to extract the customer ID from the event data and initiate a customer login API call.

1. In CMS, go to **Apps > All**.
2. Edit an app configuration.
3. Go to **Modules > Webview**.
4. Under **Customer Login Event Name**, enter the event name (for example **customerSelected**). ![The Customer Login Event Name setting highlighted in the WebView section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_config_customer_login_event.png)

### Configure a URL Deep Link

Configure a deep link to access WebView.

1. In CMS, edit a layout or hamburger menu.
2. Add a section for the deep link.
3. On the right toolbar menu, go to **Deep Link > URL**.
4. Paste the merchant-provided WebView URl.
5. Set and save the changes.![Adding the WebView URI to the Deep Link URL section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_deep_link_webview.png)

### Customer Data Sent and Received

If a WebView is configured, Salesforce sends this information:

- Store ID
- Logged-in store associate
- Attributed store associate ID

If a WebView is configured, the Salesforce customer ID is returned.

## View Customer Search Webview in the POS App

The Point of Sale app flow in determines how the app responds to customer ID information.

### Match Found

If Point of Sale receives the Salesforce customer ID, it initiates a lookup in Salesforce using the provided ID.

If a match is found in Salesforce, the customer is added to the cart. This is like how customers are chosen using our native search connector. Subsequently, the store associate is automatically redirected to the cart for further action.

### No Match Found

If no match is found for the customer ID in Salesforce, the system refrains from adding the customer to the cart. Instead, a message prompts the store associate with: "`Customer not found, please search again.`"

### Response Without Customer ID

In case the response doesn't include a customer ID, Point of Sale skips the Salesforce lookup process altogether.