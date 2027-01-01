---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90243a96d1f51b087503cddd38867de0efc655801fc563d3039cdca75a260489
title: Integrate Marketing Cloud Intelligence with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_salesforce_datorama_integration_with_asm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_salesforce_datorama_integration_with_asm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 544ae5711b4ce1fc00fd06315a1d095269e46d213fb4c89d1a98f4a38c3a6587
description: Marketing Cloud Intelligence with Advertising Sales Management provides dashboards showing real-time insights at the account and media planning levels.
products:
  - Media
release: "264"
---
# Integrate Marketing Cloud Intelligence with Advertising Sales Management

Marketing Cloud Intelligence with Advertising Sales Management provides dashboards showing real-time insights at the account and media planning levels.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Advertising Sales Management displays dynamic dashboards which focus on the monetary side of your media campaign.

The available dashboards include:

## Campaign Analytics

Using the Campaign Analytics dashboard you can view data and analysis about the performance of your media campaign. Use the filters at the top of the dashboard to filter according to Media Campaign, Media Type, Placements, Ad Space, and Date Range.

## Executive Overview

The Executive Overview dashboard gives you a visualization of your campaign revenue and pipeline revenue, along with the budgeted, forecasted, and remaining revenues, and the orphan revenue at risk. Use the filters at the top of the dashboard to filter according to Region, Sales Executive, Account, Media Type, Media Campaign, and Date Range.

## Individual Widgets

Advertising Sales Management uses embedded Marketing Cloud Intelligence dashboards and widgets with in-context filtering. This means that if you access your Account details page, the widget filters to data specific to just your account.

## Inventory Analytics

Price Adherence Analysis provides you with insights into the variance between a product's base rate and the final booked rate. With this, you can analyze the degree of discounting for a given product across multiple levels of aggregation.

Inventory Demand Analysis provides you with insights into the demand pressure to fill inventory for a given product.

## Marketing Cloud Intelligence Integration Set Up

To integrate Marketing Cloud Intelligence with Advertising Sales Management, you must set up the data streams between Marketing Cloud Intelligence, Advertising Sales Management, and your ad server.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you Begin: [Create a Google Ads Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_gads_create.htm&type=5&language=en_US)

Next, follow these set up steps:

## Set Up Identity Provider in Advertising Sales Management

Set up the Advertising Sales Management query endpoint and data stream.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In your Advertising Sales Management org, go to **Settings** and click **Setup**.
2. In Quick Find enter Identity and click **Identity Provider**.
3. Click **Enable Identity Provider**.
4. Click **Download Certificate**.
5. Under **Service Providers**, click the link to navigate to Connected Apps, from where you can create a service provider.
6. Under Web App Settings, select the option to **Enable SAML**, and enter the following information:
    
    - **Entity ID**: https://app.datorama.com
    - **ACS URL**: https://app.datorama.com/services/v2/auth/ssocallback?host=platform.datorama.com
    - **Subject Type**: Federation ID
    - **Name ID format**: urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    For **IdP Certificate**, choose the certificate that got generated when enabling Identity provider.
7. Enter the required information and click **Save**.

## Set up Single Sign-on Authentication for Marketing Cloud Intelligence

Marketing Cloud Intelligence dashboards are displayed in Advertising Sales Management. However, to access these dashboards, you must log in to Marketing Cloud Intelligence and Advertising Sales Management. If you're using a single sign-on setup, you can set up your Advertising Sales Management application and your Marketing Cloud Intelligence instance to accept your single sign-on credentials. This will keep you from having to log in to Advertising Sales Management and Marketing Cloud Intelligence separately.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Use your admin account to sign in to Marketing Cloud Intelligence.
2. Under **Account**, navigate to **Account Settings**, and then click **Single Sign-On**.
3. Select **SAML 2.0** to enable Single Sign-On.
4. Enter the **Remote Login URL** and the **X.509 certificate** from the Identity Provider.
    
    If you have the X.509 certificate stored in your local folder as a .pem file, open the file with a text editor and paste the contents of the file in the text box on your Marketing Cloud Intelligence screen.
5. If required, change the default SAML **NameID Format**.
6. If authentication is required, select **Require authentication context**.
7. Click **Save**.

You can now log in using your single sign-on credentials.