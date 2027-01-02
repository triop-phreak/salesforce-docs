---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a19b5241ac42abf83bc4181ebdebad34c015b74c0a8e794246759abadedb808c
title: Set Up the Salesforce Interactions SDK (Developer)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-setup-web-sdk-as-a-developer.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-setup-web-sdk-as-a-developer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c0d5d56c1d7c49f52dd41cdc7eafcd7dcd2a9556b0773e7d252c66d1cb3ae7c
products:
  - Data 360
---
# Set Up the Salesforce Interactions SDK (Developer)

The developer can add the data streams to the Salesforce Interaction SDK after the admin has provided the CDN URL and Sitemap. The website developer and the data specialist can complete their tasks at the same time.

| User Permissions Needed    |                                                             |
| -------------------------- | ----------------------------------------------------------- |
| To access Data Cloud Setup | System Admin profile or Data Cloud Architect permission set |

1.  In a Salesforce org with Data Cloud provisioned, go to **Data Cloud Setup**.

2.  From External Integrations, select **Websites & Mobile Apps**.

3.  For the data source to import, select **Website**.

4.  Select the events that you want to create data streams with.

    Data 360 creates separate data streams for each profile event and creates a single data stream for all engagement events.

5.  Map the associated data lake objects (DLOs) from the data stream to the Customer 360 Data Model.

6.  Send the updated sitemap to the admin.
