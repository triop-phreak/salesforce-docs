---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6566771b36d9a12080ec1cdafc3ca4187ffeb25c100e14756ba8ff843f632eb0
title: Facebook Page Insights API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbpage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdee4b84212f4c7bca4f86f328d45058854f3115c27c7221ca46a9ee4565ff14
description: Use Facebook Page Insights to track user interaction on your Facebook Fan Page. Facebook Insights is seen by all the Admins of your page to help you track the number of active users so you can better understand your page performance. Facebook Page Insights is an organic social channel connector, the data stream type is social objects, and the data lagging is three days.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Facebook Page Insights API Connector in Marketing Cloud Intelligence

Use Facebook Page Insights to track user interaction on your Facebook Fan Page. Facebook Insights is seen by all the Admins of your page to help you track the number of active users so you can better understand your page performance. Facebook Page Insights is an organic social channel connector, the data stream type is social objects, and the data lagging is three days.

## Additional Information for the Facebook Page Insights Connector

- Retrieving many pages results in a large amount of data, and can cause a timeout. If a timeout occurs, reduce the number of pages per data stream.
- Facebook Page Insight's has limitations, and you could see discrepancies in your data. For more information on the limitations See the [Facebook Developer Insights page](https://developers.facebook.com/docs/graph-api/reference/v24.0/insights).
- Facebook tends to change the lagging days. If you notice missing metrics, we recommend waiting a few days.
- Discrepancies could occur in the "Fans(Lifetime)" Measurement when the Data Stream is set to retrieve location breakdown. The discrepancies occur when a fan was attributed to a country, and is now attributed to a different country.
- If you can’t see all of the pages you manage, complete these steps in your Facebook user Settings:
    - Select **Business Integrations**.
    - Next, under **Active Business Integrations**, select **Datorama Landing Zone**.
    - Under **Show a list of the Pages you manage**, select all the pages you want to appear.
    - Save your selections.

- **[Create a Facebook Page Insights Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbpage_create.htm&release=264.0.0&type=5)**  
    To track and view Facebook Page insights, create a Facebook Page Insights data stream.