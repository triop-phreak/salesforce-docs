---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb38241434c1b52f074a7883d5495918d7889b6112136559b396c0ff9a579f3
title: Identify Customer Sentiment in Data 360 Reports (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data360_reports_customer_sentiment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_customer_sentiment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6fae7ee9148b62f745759c10cecda991447e5ca5d3c821e7d8bd43553568c0a
description: Use the AI_SENTIMENT function in row-level or summary-level formulas in Data 360 reports to analyze customer feedback and identify sentiment trends without writing code or building data pipelines. By classifying unstructured text from support tickets, reviews, call transcripts, and other sources as Positive, Negative, Neutral, Mixed, or Unknown, you can quickly analyze customer experiences alongside your structured data.
products:
  - Cross Cloud
release: "264"
---
# Identify Customer Sentiment in Data 360 Reports (Beta)

Use the AI\_SENTIMENT function in row-level or summary-level formulas in Data 360 reports to analyze customer feedback and identify sentiment trends without writing code or building data pipelines. By classifying unstructured text from support tickets, reviews, call transcripts, and other sources as Positive, Negative, Neutral, Mixed, or Unknown, you can quickly analyze customer experiences alongside your structured data.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note AI Sentiment Function in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** From Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**. Then, select **Enable AI Sentiment Function in Data Cloud Reports (Beta)**.

In the report edit mode, add a row-level or a summary level formula to access the AI\_SENTIMENT function. You can add a formula such as AI\_SENTIMENT(Support\_Ticket\_Text\_\_c) to analyze the customer sentiment in support tickets.

#### See Also

- [_Salesforce Help_: Add an AI Sentiment Formula to a Data 360 Report (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_add_ai_sentiment_function.htm&language=en_US)
- [AI\_SENTIMENT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ai-sentiment.html)