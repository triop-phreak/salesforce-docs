---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a611dd5c25ed607d8633cf45f1dd2504be7b1b68b83d13c06f1c773593592807
title: Activity Source Timeline in AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-timeline.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-timeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f249f37746f532473794fdf739ba84248d8a6f34e184fca0c5ef5d97784faee5
products:
  - AppExchange
---

# Activity Source Timeline in AgentExchange Marketplace Analytics

See how internal and external traffic sources contribute to activity on your AgentExchange listing for a time period that you specify. For example, compare how many times customers viewed your listing tile on AgentExchange’s search page versus the home page.

Internal traffic originates on the AgentExchange website, such as a customer who clicks a personalized recommendation to reach your listing. External traffic originates outside of AgentExchange, such as a customer who clicks a Facebook ad to reach your listing.

![The Activity Source Timeline visualization with highlights around the local filter menu and an individual datapoint](https://developer.salesforce.com/docs/media/activity_timeline.png)

To change activities, adjust the local filter (1). The y-axis resizes based on the traffic sources and activities that you select. To see exact values, hover over a line in the chart (2).

**tip:** If the visualization doesn’t display data, filter by a different activity or change the time period.

## Definitions

Here’s how we define the metrics that appear in this visualization.

|Metric|Description|
|------|-----------|
|Installs|Installs of your solution initiated on AgentExchange, your website, or from a code repository. For AgentExchange installs, we count the number of successful completions of the Get It Now installation flow. Includes installs in production and sandbox orgs.|
|Lead Events|Lead events on your listing. Events include: demos, test drives, chat interactions, Learn More clicks, and Get It Now clicks or installs. A customer who clicks Get It Now and then installs your solution is counted as a single lead event.|
|Tile Hovers|Hovers over your listing tile. To qualify as a hover, the customer must pause long enough over the tile to display the listing detail popover. The count includes repeat hovers by the customer.Hover is available only on the Consultants page.|
|Tile Views|Views of your listing tile. To qualify as a view, the entire tile must be visible in the customer’s browser. Includes any repeat views by the customer.|
|Visits|Visits to your listing. Includes repeat visits by the customer.|

These internal traffic sources are associated with activities.

|Traffic Source|Description|
|--------------|-----------|
|AgentExchange Browse|Activity by customers who reached your listing from areas of AgentExchange that aren’t included in other sources. For example, a customer who browses a collection or the AgentExchange home page.|
|AgentExchange Categories|Activity by customers who reached your listing from one of AgentExchange’s Solutions by Type categories.March 26, 2024 is the last date for which AgentExchange Categories data is available. After this date, Solutions by Type categories are retired from AgentExchange.|
|AgentExchange Explore|Activity by customers who reached your listing from an AgentExchange Explore page.|
|AgentExchange Learn|Activity by customers who reached your listing from an AgentExchange Learn page.|
|AgentExchange Sponsored|Activity by customers who reached your listing from an AgentExchange Sponsored Solutions section.After March 26, 2024, this traffic source includes data only from the Sponsored Solutions section on the AgentExchange home page or the Consultants page.|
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
|Web|Activity by customers who reached your listing from a web source that isn’t affiliated with Facebook or Google. Includes traffic from your company’s website.|
|X (Twitter)|Activity by customers who reached your listing from an X (formerly Twitter) post or ad.|

