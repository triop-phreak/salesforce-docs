---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 107604b251512cbe9aead95855e182dfbd82bdaaa90ce7876b314920a5851db6
title: Lead Events Timeline in AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-lead-timeline.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-lead-timeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cd5f30d14e59e64286372d8330b0d0638fb2dca7cb5998179271d9208d0bbed
products:
  - AppExchange
---

# Lead Events Timeline in AgentExchange Marketplace Analytics

See how lead events on your AgentExchange listing change over time. For example, track the performance of your test drive or demo over time.

![The Lead Events Timeline with a historical lead data point.](https://developer.salesforce.com/docs/media/lead_events_timeline.png)

To see exact values, hover over a line in the chart (1).

**tip:** If the visualization doesn’t display data, filter by different metrics, or change the time period.

## Definitions

Here’s how we define the metrics that appear in this visualization.

|Metric|Description|
|------|-----------|
|Chat|A lead event that results from an AgentExchange Chat interaction. These interactions include conversations with a human or chatbot and meetings booked.AgentExchange Chat is required to view chat data in Marketplace Analytics. Learn about AgentExchange Chat in the [Salesforce Partner Community](https://partners.salesforce.com/s/education/general/AppExchange_Chat).|
|Demo|A lead event that results from a demo tile click.|
|Get It Now|A lead event that results from a Get It Now button click.|
|Learn More|A lead event that results from a Learn More button click.|
|Historical|A lead event that occurred on your listing before April 16, 2021. Historical lead events are created by test drives, demos, Learn More clicks, and installs or Get It Now clicks, but aren’t categorized.|
|Test Drive|A lead event that results from a Start Test Drive button click.|

## Considerations

Marketplace Analytics categorizes lead events by listing activity starting on April 16, 2021. Before that date, we show only *historical* lead events.

