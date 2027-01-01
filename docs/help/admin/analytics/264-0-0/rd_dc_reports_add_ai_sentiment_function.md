---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8005c5b00eaca83f18e394bd34112638fff730ab3b870fbf55fa32c8b0c7319
title: Add an AI Sentiment Formula to a Data 360 Report (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_add_ai_sentiment_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_add_ai_sentiment_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de1af98be1de8f93cf309f8aeeb761bc8280d6fe19b0fce76ebcbae68bc2e1e5
description: Add the AI_SENTIMENT function in a Data 360 report to analyze unstructured text fields, such as support tickets, customer reviews, or survey responses, and return a sentiment classification for each record.
products:
  - Cross Cloud
release: "264"
---
# Add an AI Sentiment Formula to a Data 360 Report (Beta)

Add the `AI_SENTIMENT` function in a Data 360 report to analyze unstructured text fields, such as support tickets, customer reviews, or survey responses, and return a sentiment classification for each record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note AI Sentiment Function in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. From Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**.
2. Select **Enable AI Sentiment Function in Data Cloud reports (Beta)**.
3. Create or open a Data 360 report.
4. From the Columns section of the Outline pane, click the dropdown, and select **Add Row-Level Formula**.
    
    You can also add an AI sentiment function to a summary formula.
5. Enter a column name and description for the row-level formula.
6. Set the formula output type to **Text**.
7. From the Fields tab, select the **AI\_SENTIMENT** function and then add it to the formula editor.
    
    The AI\_SENTIMENT function performs sentiment analysis on text input, and returns a sentiment label. For more details, see [AI\_SENTIMENT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ai-sentiment.html)
8. Enter this formula, replacing text\_field with the name of the text field you want to analyze.
    
    ```
    AI_SENTIMENT(text_field)
    ```
    
    `text_field` is a text field or expression containing the unstructured text to analyze.
9. To check the formula for errors, click **Validate**.
10. Save and run the report.
    
    The sentiment column displays Positive, Negative, Neutral, Mixed, or Unknown for each row.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example

To triage support tickets by sentiment, add this formula as a calculated column on a report that includes a text field with ticket descriptions:

```
AI_SENTIMENT(Support_Ticket_Text__c)
```

The report shows a sentiment value for each ticket so you can filter or group records by sentiment.