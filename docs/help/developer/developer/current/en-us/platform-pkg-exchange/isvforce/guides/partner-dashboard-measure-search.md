---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cd5c8907fc04da4792b626fc92515f8f2d74be7c17276ad4a6e65da89b70a3b
title: Measure Sponsored Search Promotion Impact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-measure-search.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-measure-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 652805163cfadd36285ebaaf070e6fa339a95b7b2a4e03acb193f8b9375041a8
products:
  - AppExchange
---

# Measure Sponsored Search Promotion Impact

To measure the impact of a co-marketing Sponsored Search Promotion, use a formula provided by Salesforce and data from AgentExchange Marketplace Analytics. The formula compares listing visits during a time period with a Sponsored Search Promotion to an equivalent period without a promotion.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To view Marketplace Analytics:|Manage Listings|

**note:** To view promotion data, you must participate in the Partner Co-Marketing Program. Learn more about the program on [AgentExchange](https://appexchange.salesforce.com/mktcollections/curated/appexchange-marketing-program-amp).

The formula for measuring the impact of a Partner Co-Marketing Sponsored Search Promotion is:

`{impact} = 100 * ((({visitsSponsoredSearch} + {visitsSearchPromotion}) - {visitsSearchControl}) / {visitsSearchControl})`

The value that you calculate for _impact_ provides the percentage increase or decrease in visits to your listing during the promotion compared to the period without the promotion. For example, if _impact_ is 10, that means your listing received 10% more visits during the promotion period.

The steps in this task walk you through how to find the data that replaces the placeholder values in the formula for a Sponsored Search Promotion.

## Steps

1.  Log in to the [Salesforce Partner Community](https://partners.salesforce.com/).

2.  Click **Publishing** | **Home** | **Analytics**.

3.  Select a listing with a Sponsored Search Promotion.

4.  Compile activity data for the promotion period.

    1.  For Time Period, select **Custom**, and then specify the start and end dates of the sponsored search promotion.

    2.  Go to the Activity Sources visualization.

    3.  For Activity, select all sources but **Visits** to remove them from visualization.

    4.  In the visualization, hover over the AgentExchange Search segment, and then note the number of visits as _visitsSearchPromotion_.

    5.  Hover over the AgentExchange Sponsored Search segment, and then note the number of visits as _visitsSponsoredSearch_.

5.  Compile activity data for the control period.

    1.  For Time Period, select **Custom**, and then specify a date range with the same length as the promotion.

        Avoid date ranges that overlap with a promotion.

        For example, if your promotion ran for 30 days, specify another 30-day period.

    2.  Go to the Activity Sources visualization.

    3.  For Activity, select all sources but **Visits** to remove them from visualization.

    4.  In the visualization, hover over the AgentExchange Search segment, and then note the number of visits as _visitsSearchControl_.

6.  Calculate the impact of the promotion using the compiled data and this formula:

    `{impact} = 100 * ((({visitsSponsoredSearch} + {visitsSearchPromotion}) - {visitsSearchControl}) / {visitsSearchControl})`



## Example
Jona, a search engine optimization consultant, wants to measure the impact of a Sponsored Search Promotion that his client purchased in the second quarter (Q2) of the previous fiscal year.

In Marketplace Analytics, Jona starts by compiling data for the promotion period. He adjusts the time period to match the start and end dates of the quarter. In the Activity Sources visualization, he notes that his client’s listing received 413 visits from Search sources (_visitsSearchPromotion_ = 413) and 224 visits from Sponsored Search sources (_visitsSponsoredSearch_ = 224).

Next, Jona compiles data for the control period. For the control period, he chooses Q2 of the current fiscal year. He adjusts the time period to match the start and end dates of the quarter. In the Activity Sources visualization, he notes that the listing received 436 visits from Search sources (_visitsSearchControl_ = 436).

Using the promotion and control period data, he calculates the impact:

`{impact} = 100 * ((({visitsSponsoredSearch} + {visitsSearchPromotion}) - {visitsSearchControl}) / {visitsSearchControl})`

`{impact} = 100 * (((224 + 413) - 436) / 436)`

`{impact} = 46.1`

This impact value means the client’s listing received about 46% more visits during the promotion compared to the control period.

## Next Steps

After you calculate the impact of a promotion, you can compare it to Partner Co-Marketing Program historical averages. See the [Salesforce Partner Community](https://partners.salesforce.com/pdx/s/partnercomarketing-landing).

