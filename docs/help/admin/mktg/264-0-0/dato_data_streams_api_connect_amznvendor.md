---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b5d6d67991662ea05b38cc7bcde7d2397f2b15fdffe45cb71e51ac5b01f1fec
title: Amazon Vendor Central Inventory API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amznvendor.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznvendor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 683107c513672ad8235bd4d316a5b2ac40a954fed955ff771f2a4baed7e2f6ac
description: Amazon Vendor Central Inventory is a web interface used by first-party sellers, such as direct manufacturers and distributors, for selling products directly to Amazon.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Amazon Vendor Central Inventory API Connector in Marketing Cloud Intelligence

Amazon Vendor Central Inventory is a web interface used by first-party sellers, such as direct manufacturers and distributors, for selling products directly to Amazon.

By connecting to the Amazon Vendor Central Inventory API, you get information about sales and traffic, consumer behavior, operations, and more. You can view this data using the Amazon Standard Identification Number (ASIN) of the products. The data stream type is ecommerce, and data lagging is 1 day.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_important.png)

Important Due to Amazon’s new authentication process, you must re-authenticate all Amazon accounts once a year to ensure your data is up-to-date. For more information about this workflow, see [Amazon Authentication Workflow](https://developer-docs.amazon.com/sp-api/docs/selling-partner-appstore-authorization-workflow).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Because of an Amazon limitation, you can fetch only the past 7 days of your data. After connecting your data to Marketing Cloud Intelligence, the API brings in data according to the set schedule (the default is daily), and it accumulates in Marketing Cloud Intelligence.

More details about the Amazon Vendor Central Inventory API connector:

- The Amazon Vendor Central Inventory API connector brings in the ASIN product number as shown in Amazon Vendor Central and maps it as ‘Product Key’ automatically.
- You can connect more than one marketplace to the connector, however you must create a separate data stream per each marketplace.
- Amazon sometimes requires your approval to share data with Marketing Cloud Intelligence.
- Amazon Vendor Central Inventory allows you to query 7 days back of data. After you connect your data to Marketing Cloud Intelligence the API continues bringing in data according to the set cadence, which is automatically set to daily.
- Currently you can’t retrieve direct-fulfillment data with this connector; however a new connector is being developed to handle this use case. For more information, contact Marketing Cloud Intelligence support.

- **[Create an Amazon Vendor Central Inventory Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznvendor_create.htm&release=264.0.0&type=5)**  
    Connect your Amazon Vendor Central Inventory data to Marketing Cloud Intelligence.