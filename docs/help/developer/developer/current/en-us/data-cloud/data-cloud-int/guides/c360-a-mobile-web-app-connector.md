---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c56361e61b66fb9333ded1d6a13e65a61dd0ced7331c0043884ee6a301cbf63e
title: Web and Mobile App Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-mobile-web-app-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-web-app-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ca1bd252bd1a9577abe5470c4e725071169f294658f27d0229cd94560860298
products:
  - Data 360
---
# Web and Mobile App Connector

Connect your web and mobile apps to Data 360 to collect customer engagement data. This data helps you customize messages, create automations, or support AI projects. After it’s connected, set up data streams to ingest your data into Data 360, allowing you to access and query this data for various uses.

## Implementation Process

Admins and developers work together to set up web and mobile connections in Data 360.

1. Create a connection in Data Cloud Setup
2. Build data capture rules (or sitemap)
3. Create event definitions (also called a schema)
4. To capture engagement data, add a JavaScript beacon script (or CDN script) to your website or app code
5. Create a data stream

After a data stream has been created, data can begin flowing in from your web or mobile app. To get started with setup, your sitemap, and schema, see [Connect Your Websites and Mobile Apps to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mobile-web-connection.md).

## Frequency

Data 360 ingests data from the website and mobile apps depending on the data type. Engagement data is collected every 15 minutes while profile data is collected every hour.

## Connector Status for the Mobile App and Website

If you’re an admin for Data 360, you can see the status of your connector app on the app details page. The status indicates the current state of the connector app.

## Create a Web or Mobile App Data Stream

Create a data stream to begin the flow of data from a website or mobile app. Data 360 ingests engagement data every 15 minutes and profile data every hour from the website and mobile apps.

## Delete a Connector App

As an admin in Data 360, you can delete a mobile or a website connector app.

### See Also

- [Trailhead: Web Engagement Data in Data 360](https://trailhead.salesforce.com/content/learn/modules/web-engagement-data-in-data-cloud)
