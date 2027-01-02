---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d89e5ef1671971651b7fc95ff82eb2269d60907f79c40416fc4cad2c1c776e0
title: Activity Sources in AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-sources.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f95091b2ff1a1fb23c599931e2b85dd9b69d7b57ff08b4ccc353daf8e12d1a
products:
  - AppExchange
---

# Activity Sources in AgentExchange Marketplace Analytics

See how internal and external traffic sources contribute to activity on your AgentExchange listing. For example, see how many installs resulted from customers who discovered your listing in an AgentExchange search versus a Google search.

![The Activity Sources visualization with highlights around the local filter menu and the datapoint tooltip.](https://developer.salesforce.com/docs/media/activity_sources.png)

To see exact values, hover over a chart segment (1).

**tip:** If the visualization doesn’t display data, filter by different metrics, or change the time period.

## Definitions

Here’s how we define the metrics that appear in this visualization.

|Metric|Description|
|------|-----------|
|Demos|Demo button clicks associated with the source.|
|Installs|Installs associated with the source.Qualifying installs include the ones initiated on AgentExchange, your website, or from a code repository. For AgentExchange installs, the number represents successful completions of the Get It Now installation flow, and includes installs in production and sandbox orgs.|
|Lead Events|Lead events associated with the source.Lead events include: demos, test drives, chat interactions, Learn More clicks, and Get It Now clicks or installs. A customer who clicks Get It Now and then installs your solution is counted as a single lead event.|
|Test Drives|Test drive button clicks associated with the source.|
|Visits|Unique listing visits associated with the source.|

These internal traffic sources are associated with activities.

|Traffic Source|Description|
|--------------|-----------|
|AgentExchange Browse|Activity by customers who reached your listing from areas of AgentExchange that aren’t included in other sources. For example, a customer who browses a collection or the AgentExchange home page.|
|AgentExchange Categories|Activity by customers who reached your listing from one of AgentExchange’s Solutions by Type categories.March 26, 2024 is the last date for which AgentExchange Categories data is available. After this date, Solutions by Type categories are retired from AgentExchange.|
|AgentExchange Explore|Activity by customers who reached your listing from an AgentExchange Explore page.|
|AgentExchange Sponsored|Activity by customers who reached your listing from an AgentExchange Sponsored Solutions section.After March 26, 2024, this traffic source includes data only from the Sponsored Solutions section on the AgentExchange home page.|
|AgentExchange Sponsored Explore|Activity by customers who reached your listing from the Sponsored Solutions section on an AgentExchange Explore page.|
|AgentExchange Sponsored Search|Activity by customers who reached your listing from the Sponsored Solutions section on an AgentExchange search results page.|
|AgentExchange Recommended|Activity by customers who reached your listing from an AgentExchange personalized recommendation.|
|AgentExchange Search|Activity by customers who reached your listing from a search made using the AgentExchange search bar.|

These external traffic sources are associated with activities.

|Traffic Source|Description|
|--------------|-----------|
|Facebook|Activity by customers who reached your listing from a Facebook page or ad. Includes organic traffic and traffic from ads shown on the Facebook site or Facebook’s Audience Network.|
|Google|Activity by customers who reached your listing from a Google search or ad. Includes organic search traffic and traffic from ads shown on the Google Search Network or Google Display Network.|
|LinkedIn|Activity by customers who reached your listing from a LinkedIn post or ad.|
|Web|Activity by customers who reached your listing from any web source that isn’t affiliated with Facebook or Google. Includes traffic from your company’s website.|
|X (Twitter)|Activity by customers who reached your listing from an X (formerly Twitter) post or ad.|

