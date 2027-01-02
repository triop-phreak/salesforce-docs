---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5be547ce0080be8932cc795fa4b852906d39fdc0c2e64e7c80af23e43bdcd167
title: Measure Paid Media Promotion Impact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-measure-media.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-measure-media.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6407b29e29fde7b5fe46781af711df1f3f5c0a628dc9d79a8d445153a7395e48
products:
  - AppExchange
---

# Measure Paid Media Promotion Impact

To measure the impact of a co-marketing Paid Media Promotion, use a formula provided by Salesforce and data from AgentExchange Marketplace Analytics. The formula compares listing visits during a time period with a Paid Media Promotion to an equivalent period without a promotion.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To view Marketplace Analytics:|Manage Listings|

**note:** To view promotion data, you must participate in the Partner Co-Marketing Program. Learn more about the program on [AgentExchange](https://appexchange.salesforce.com/mktcollections/curated/appexchange-marketing-program-amp).

The formula for measuring the impact of a Partner Co-Marketing Paid Media Promotion is:

`{impact} = 100 * ((({visitsSponsoredWeb} + {visitsSponsoredGoogle}) - ({visitsWebControl} + {visitsGoogleControl})) / ({visitsWebControl} + {visitsGoogleControl}))`

The value that you calculate for _impact_ provides the percentage increase or decrease in visits to your listing during the promotion compared to the period without the promotion. For example, if _impact_ is 30, that means your listing received 30% more visits during the promotion period.

The steps in this task walk you through how to find the data that replaces the placeholder values in the formula for a Paid Media Promotion.

## Steps

1.  Log in to the [Salesforce Partner Community](https://partners.salesforce.com/).

2.  Click **Publishing** | **Home** | **Analytics**

3.  Select a listing with a Paid Media Promotion.

4.  Compile activity data for the promotion period.

    1.  For Time Period, select **Custom**, and then specify the start and end dates of the paid media promotion.

    2.  Go to the Activity Sources visualization.

    3.  For Activity, select all sources but **Visits** to remove from visualization.

    4.  In the visualization, hover over the Web segment, and then note the number of visits as _visitsSponsoredWeb_.

    5.  In the visualization, hover over the Google segment, and then note the number of visits as _visitsSponsoredGoogle_.

5.  Compile activity for the control period.

    1.  For Time Period, select **Custom**, and then specify a date range with the same length as the promotion.

        Avoid date ranges that overlap with a promotion.

        For example, if your promotion ran for 30 days, specify another 30-day period.

    2.  Go to the Activity Sources visualization.

    3.  For Activity, select all sources but **Visits** to remove from visualization.

    4.  In the visualization, hover over the Web segment, and then note the number of visits as _visitsWebControl_.

    5.  In the visualization, hover over the Google segment, and then note the number of visits as _visitsGoogleControl_.

6.  Calculate the impact of the promotion using the compiled data and this formula:

    `{impact} = 100 * ((({visitsSponsoredWeb} + {visitsSponsoredGoogle}) - ({visitsWebControl} + {visitsGoogleControl})) / ({visitsWebControl} + {visitsGoogleControl}))`



## Example
Emi, a social media manager at Codey’s DevOps Toolkit, wants to measure the impact of a Paid Media Promotion that ran for 30 days in the first quarter (Q1) of the current fiscal year.

In Marketplace Analytics, Emi starts by compiling data for the promotion period. He adjusts the time period to match the start and end dates of the promotion. In the Activity Sources visualization, he notes that the DevOps Toolkit listing received 466 visits from Web sources (_visitsSponsoredWeb_ = 466) and 33 visits from Google sources (_visitsSponsoredGoogle_ = 33).

Next, Emi compiles data for the control period. For the control period, he chooses 30 days from Q1 of the previous fiscal year. He adjusts the time period to match the start and end dates of the 30-day period. In the Activity Sources visualization, he notes that the listing received 192 visits from Web sources (_visitsWebControl_ = 192) and 50 visits from Google sources (_visitsGoogleControl_ = 50).

Using the promotion and control period data, he calculates the impact:

`{impact} = 100 * ((({visitsSponsoredWeb} + {visitsSponsoredGoogle}) - ({visitsWebControl} + {visitsGoogleControl})) / ({visitsWebControl} + {visitsGoogleControl}))`

`{impact} = 100 * (((466 + 33) - (192 + 50)) / (192 + 50))`

`{impact} = 106.2`

This impact score means Codey’s DevOps Toolkit received about 106% more visits during the promotion compared to the control period.

## Next Steps

After you calculate the impact of a promotion, you can compare it to Partner Co-Marketing Program historical averages. See the [Salesforce Partner Community](https://partners.salesforce.com/pdx/s/partnercomarketing-landing).

