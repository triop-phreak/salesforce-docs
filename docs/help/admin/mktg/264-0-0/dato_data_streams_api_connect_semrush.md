---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476e81f92c59add266594d9352da90a1cf33fdba75fc57bd6c5de70d01d803c7
title: SEMrush API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_semrush.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_semrush.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2ae24b874f60f1d8429926048be33c63f0e778c03a36e8d592cadcf503e21e
description: Use the SEMrush API connector to analyze competitor domains, traffic, and keywords. Configure the connector to retrieve live data from SEMrush.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# SEMrush API Connector

Use the SEMrush API connector to analyze competitor domains, traffic, and keywords. Configure the connector to retrieve live data from SEMrush.

Data Lagging: 0 Days

## Prerequisites

You need a SEMrush API key. You can get an API key as part of the [SEMrush API package](https://developer.semrush.com/api/). When you purchase a package, Marketing Cloud Intelligence uses 'line' requests for live data only.

Your SEMrush account must have enough API units for the report you retrieve. SEMrush charges API units for every line a report returns: 10 units per line for Domain\_organic\_search\_Keywords and 40 units per line for Competitors in Organic Search. A request returns up to 10,000 lines by default, which can require up to 100,000 units for Domain\_organic\_search\_Keywords and 400,000 units for Competitors in Organic Search. If your account doesn't have enough units, the stream fails. To check your balance in SEMrush, go to **Subscription info** > **API units**.

## Details

- **Data validation:** Compare the Marketing Cloud Intelligence view with the table view for the selected report.
- **Data availability:** SEMrush shows live or monthly historical data. Marketing Cloud Intelligence retrieves only live data, which starts aggregating from the stream’s creation date. SEMrush doesn’t provide a daily view, but Marketing Cloud Intelligence does.
- **Date coverage:** because SEMrush reports data only for the current date, you can’t reprocess past dates in SEMrush streams.
- **Data mapping:** SEMrush uses a different structure from the 'Search Keyword' data model. Link 'Keyword Name' and 'Position' in a many-to-many relationship, or concatenate them to create a unique 'Keyword Key'.
    
    ```
    csv['keyword_name'] + csv['position']
    ```
    
    Then map 'Keyword Name' to 'Keyword Name' and 'Position' to 'Keyword Custom Attribute'.

## General Setup

- Select the report that you want to retrieve:
    - **Domain\_organic\_search\_Keywords** — corresponds to the 'Positions' report in SEMrush.
    - **Competitors in Organic Search** — corresponds to the 'Competitors' report in SEMrush.
- Enter the domain for which you want to retrieve data. If you don't enter a domain, the stream fails.
- Select **Database Type**. This field refers to the databases available at the top of the report.
- Select the appropriate **Data Stream Type**.

## Troubleshooting

The stream fails with the error **API UNITS BALANCE IS ZERO** (error 132). This error sometimes appears even when your SEMrush balance is above zero. Each stream requests up to 10,000 lines, and SEMrush charges API units for every line returned: 10 units per line for Domain\_organic\_search\_Keywords and 40 units per line for Competitors in Organic Search. A default request for 10,000 lines requires up to 100,000 units or 400,000 units. If your balance is lower than that amount, the request fails.

To resolve the error, take the following actions:

- In SEMrush, go to **Subscription info** > **API units** and check your remaining balance.
- If the balance is lower than the units the report requires, add API units or upgrade your SEMrush subscription.
- Run the stream again.