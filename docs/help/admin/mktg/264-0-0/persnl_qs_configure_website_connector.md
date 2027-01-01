---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf4e9cf6c87d9b0d533f82a5b778ad2e1d0b989ad674e1e2972ba357be8ad05
title: Configure a Website Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_configure_website_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_website_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c34fc89af1efdbd2eb204340487433eda70abd25b7442e4f368f301e6380ba63
description: To allow data to move between interactions on your website and Salesforce Personalization, you must create a connector, create a sitemap, and install the SDK that sends interaction data back to Salesforce Personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Website Connector

To allow data to move between interactions on your website and Salesforce Personalization, you must create a connector, create a sitemap, and install the SDK that sends interaction data back to Salesforce Personalization.

## Create a Connector

To send data from your website to Salesforce, you must configure a connector.

1. From Data Cloud Setup, search Configuration, and then click **Websites & Mobile Apps**.
2. Click **New**.
3. Enter a connector name.
4. From the Connector Type dropdown, select **Website**, and then click **Save**.

## Create a Sitemap

A sitemap is a JavaScript file that defines the logic to capture data across different pages of your website. It's used by the SDK to collect interaction data and share it with Data 360.

1. In Data Cloud Setup under Configuration, click **Websites & Mobile Apps**.
2. To open the website record page, click the website.
3. In Sitemap, upload the file. If you change the sitemap later, to upload the new one, click **Upload | Replace Sitemap**.
4. Navigate to the location of the sitemap that you saved.
5. Select the file and then click **Open**.
6. Review the sitemap for errors, and save your sitemap.
    
    For more information about Interactions SDK sitemaps, see [Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-and-upload-a-sitemap) or review this [example sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/example-sitemap.html) in Salesforce Developer Documentation.

## Verify Your Data Space in SDK

A data space relates to the data streams and data graphs that are used for personalization. Out of the box, Salesforce Personalization works with the default data space. To use a different data space, you must define it via an API call.

This example shows an API call to define your data space:

```
SalesforceInteractions.init({
  consents: [],
  personalization: {
    dataspace: "personalizationDemo",
  },
});
```

#### See Also

- [Create and Upload a Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-and-upload-a-sitemap)
- [Example Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/example-sitemap.html)
- [Upload a Website Sitemap to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-upload-a-sitemap-file.html)
- [Request Personalization Through the Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/request-personalization-through-sitemap.html)