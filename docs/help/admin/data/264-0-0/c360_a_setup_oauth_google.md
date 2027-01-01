---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c98e858f173e3bb319a6beca9881caaf0338a8efa74ea0fdd02813237b6b482b
title: Set Up Connectors with Google OAuth
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_setup_oauth_google.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_google.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40430cec0f1641f654e81913bd17e7941eb462ac49b93486c7ec488535aa647c
description: To create a connection in Data Cloud securely without sharing passwords, some external connectors allow access using OAuth (Open Authorization). If using OAuth, there are several prerequisite implementation steps to complete before you connect the source to Data Cloud.
products:
  - Data 360
release: "264"
---
# Set Up Connectors with Google OAuth

To create a connection in Data Cloud securely without sharing passwords, some external connectors allow access using OAuth (Open Authorization). If using OAuth, there are several prerequisite implementation steps to complete before you connect the source to Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

Follow these prerequisite steps before connecting to the data source in Data Cloud Setup. To complete these steps you must have admin access.

![bookmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) Bookmark this page or keep it open to refer to this topic as you complete these tasks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Steps and links outside of Salesforce content may not be updated or accurate.

## Create a Custom OAuth Application

Before you can define your authentication provider in Salesforce, you can optionally create a custom OAuth application on your provider's website. The process can vary depending on your provider.

1. According to your provider's documentation, create a private app on their website.
2. Write down these configuration values:
    1. Client ID
    2. Client Secret

## Configure an Authentication Provider

Create an authentication provider in Salesforce and then update your provider with the callback URL.

1. From Setup, in the Quick Find box, enter Auth. Providers, and then select it.
2. Click **New**.
3. Select **Google** from the provider type dropdown.
4. Fill out the required information (1).
    
    1. Name—Enter a name for the Authentication provider.
    2. URL Suffix—The URL automatically gets suffixxed with the name you have given to the Authentication provider.
    
    ![Goolge Auth Provider creation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/GoogleOauth_24Oct2024.jpg)
5. Complete these fields.
    1. Consumer Key—Add Google App's Application ID.
    2. Consumer Secret—Add Google App's Client Secret Value.
6. (For structured and unstructured data ingestion) Set the Authorize Endpoint URL to `https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent`.
7. Update the Scope (2) for the connector you’re using. All start with: https://www.googleapis.com/auth/\[VARIABLE\]. Find the variables listed for each connector.
    1. Google Ad Manager: analytics.readonly
    2. Google Analytics: analytics.readonly
    3. Google Contacts: userinfo.email, userinfo.profile, or contacts
    4. Google Campaign Manager: dfatrafficking, drareporting, or ddmconversions
    5. Google Drive: userinfo.email, userinfo.profile, drive.readonly
    6. Google Sheets: userinfo.email, userinfo.profile, drive.readonly
    7. Google Spanner: spanner.data
8. Click **Save**.

Several client configuration URLs are generated after defining the authentication provider. Write down the callback URL from the Salesforce configuration after you save your work.

After defining the authentication provider in Salesforce, go back to your provider and update your app's callback URL.