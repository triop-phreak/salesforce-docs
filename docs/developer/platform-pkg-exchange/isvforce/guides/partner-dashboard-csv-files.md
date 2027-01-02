---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a7a321b16bc65ca2cd7b3ffa2ced3eae07a1b5f91596c9dc0d7702563d3c1b8
title: CSV Files in AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-csv-files.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-csv-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42c84a27618b5f8724031bb915e017afc3b38b4d30afaebc15fe267f230c12e6
products:
  - AppExchange
---

# CSV Files in AgentExchange Marketplace Analytics

You can export data from AgentExchange Marketplace Analytics in comma-separated value (.csv) format. When you export data, Marketplace Analytics creates a separate .csv file for each dashboard visualization.

We format .csv files as follows.

**note:** Activity Summary by Region and Co-Marketing Performance Timeline data isn’t available in .csv format.

-   The first row is the header and provides column names. Subsequent rows represent records.
-   Within rows, values are separated by commas.
-   Negative values are prefixed with a minus sign.

## Activity Source Timeline File

Provides data from the Activity Source Timeline visualization with your global and local filter selections applied.


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filters are set to show visits by day for these traffic sources: AgentExchange Explore and AgentExchange Search.

```nolang
Date,Source,Activity,Count of Activity
2019-01-01,AgentExchange Explore,Visits,25
2019-01-01,AgentExchange Search,Visits,50
2019-01-02,AgentExchange Explore,Visits,30
2019-01-02,AgentExchange Search,Visits,60
```

## Customer Engagement File

Provides data from the Customer Engagement visualization with your global and local filter selections applied.


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filters are set to show resource views by day.

```nolang
Date,Activity,Count of Activity
2019-01-01,Customization Guide,10
2019-01-01,Datasheet,20
2019-01-02,Customization Guide,20
2019-01-02,Datasheet,40
```

## Activity Sources File

Provides data from the Activity Sources visualization with your global and local filter selections applied.


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filter is set to show visits.

```nolang
Source,Activity,Count of Activity,Percentage of Total Activity,Rank
AgentExchange Browse,Visits,500,20.41,1
AgentExchange Categories,Visits,450,18.37,2
AgentExchange Search,Visits,400,16.33,3
AgentExchange Recommended,350,14.29,4
```

**note:** For brevity, this sample shows only four traffic sources: AgentExchange Browse, AgentExchange Categories, AgentExchange Search, and AgentExchange Recommended. The file that you export from your dashboard provides all traffic sources.

## Top AgentExchange Searches File

Provides data from the Top AgentExchange Searches visualization with your global and local filter selections applied.


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filter is set to show the top search terms associated with visits and demos.

```nolang
Search Term,Activity,Count of Activity
Geolocation,Visits,50
Geolocation,Demos,40
Maps,Visits,30
Maps,Demos,20
```

## Lead Events Timeline File

Provides data from the Lead Events Timeline visualization with your global and local filter selections applied.


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filter is set to show Get It Now clicks and demos.

```nolang
Date,Lead Type,Count of Leads
2021-05-03,Get It Now,31
2021-05-03,Watch Demo,3
2021-05-04,Get It Now,40
2021-05-04,Watch Demo,8
```

## Lead Events File

Provides data from the Lead Events visualization with your global and local filter selections applied.


## Example
This example shows the header row and two rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filter is set to show Get It Now clicks and demos.

```nolang
Lead Type,Count of Leads,Percentage of Total Leads
Get It Now,666,87.6
Watch Demo,94,12.4
```

## Chat Engagement File

Provides data from the Chat Engagement visualization with your global and local filter selections applied.

**note:** AgentExchange Chat is required to view chat data in Marketplace Analytics. Learn about AgentExchange Chat in the [Salesforce Partner Community](https://partners.salesforce.com/s/education/general/AppExchange_Chat).


## Example
This example shows the header row and four rows of sample data. These filters were applied.

-   The global filter is set to show data for the last 30 days.
-   The local filter is set to show conversations.

```nolang
Date,Activity,Type,Total for Activity
2021-05-03,Conversations,Chatbot Conversations,26
2021-05-03,Conversations,Human Conversations,4
2021-05-04,Conversations,Chatbot Conversations,22
2021-05-04,Conversations,Human Conversations,2
```

