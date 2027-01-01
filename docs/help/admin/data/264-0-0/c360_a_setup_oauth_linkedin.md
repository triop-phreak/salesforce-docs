---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a8ed308a370367ee9c0cb021db9ec34426b8736c47bded57acf8bbbdadd5b92
title: Set Up Connectors with LinkedIn OAuth
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_setup_oauth_linkedin.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_linkedin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 027bb16d5bc6b0e0c11eedbcd246b9109dc41b3898ca5f50a2549fbcfac3c115
description: To create a connection in Data Cloud securely without sharing passwords, some external connectors allow access using OAuth (Open Authorization). If using LinkedIn OAuth, there are several prerequisite implementation steps to complete before you connect the source to Data Cloud.
products:
  - Data 360
release: "264"
---
# Set Up Connectors with LinkedIn OAuth

To create a connection in Data Cloud securely without sharing passwords, some external connectors allow access using OAuth (Open Authorization). If using LinkedIn OAuth, there are several prerequisite implementation steps to complete before you connect the source to Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

Follow these prerequisite steps before connecting to the data source in Data Cloud Setup. To complete these steps you must have admin access.

![bookmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) Bookmark this page or keep it open to refer to this topic as you complete these tasks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Steps and links outside of Salesforce content may not be updated or accurate.

## Create a Custom OAuth Application

Before you can define your authentication provider in Salesforce, you can optionally create a custom OAuth application on your provider's website. The process can vary depending on your provider.

1. Create a private app according to [LinkedIn's documentation](https://www.linkedin.com/help/linkedin/answer/a1667239).
2. Write down these configuration values:
    1. Client ID
    2. Client Secret
    3. Authorization Endpoint URL (optional)
    4. Token Enpoint URL (optional)

## Configure an Authentication Provider

Create an authentication provider in Salesforce and then update your provider with the callback URL.

1. From Setup, in the Quick Find box, enter Auth. Providers, and then select it.
2. Click **New** and select **LinkedIn** from the provider type dropdown.
3. Fill out the required information.
    1. Name—Enter a name for the Authentication provider.
    2. URL Suffix—The URL automatically gets suffixxed with the name you have given to the Authentication provider.
    3. Consumer Key—Add the Client ID from LinkedIn.
    4. Consumer Secret—Add LinkedIn's Client Secret Value.
4. Click **Save**.

Several client configuration URLs are generated after defining the authentication provider. Write down the callback URL from the Salesforce configuration after you save your work.

After defining the authentication provider in Salesforce, go back to your provider and update your app's callback URL.