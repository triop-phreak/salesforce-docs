---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb37bebdea7050b76210397e853878382d147a5db685482fb9ff1dee71f01a8d
title: MDP Harmonizing LiteConnect with Other Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_lite_harmonize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_lite_harmonize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d56406003a9480f01f3670d934e316fd31f305322e262174ea2ee5a48ae7e8
description: You can harmonize or integrate LiteConnect data streams with other data streams using Vlookup, data fusion, or calculated dimensions. However, LiteConnect data streams are naturally harmonized at the date level, so you can consolidate measurements by date.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Harmonizing LiteConnect with Other Data Sources

You can harmonize or integrate LiteConnect data streams with other data streams using Vlookup, data fusion, or calculated dimensions. However, LiteConnect data streams are naturally harmonized at the date level, so you can consolidate measurements by date.

**Vlookup**

With Vlookup, you can identify like values across data streams to populate one data stream with data from another. For example, a pizza store wants to cross-match its delivery data from Facebook with weather data to see if there’s a correlation. They can run the Vlookup command from the Facebook data stream to find similar dates in the LiteConnect weather data. They can then pull the weather conditions for matching date values. In the mapping of the API data stream, they can use the Strategy entity to house this formula:

`VLOOKUP(csv['Facebook Date], [‘Gsom Date’], [‘conditions’],true,false,{'Gsom Weather'})`

The pizza store created a widget to display the data.

![LiteConnect VLOOKUP example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_lite_vlookup.png)

You can also source Vlookup in LiteConnect. For example, you can include the Vlookup command in a formula in a LiteConnect data stream header to pull data from another data stream.

**Data Fusion**

Data fusion creates a link between two dimensions from different data stream types based on identical values. You can unify identical campaign values and measurements from different data streams in a single widget. Data fusion is easier to set up than Vlookup. It’s more appropriate for unifying measurements from different data streams rather than pulling dimension values, which is done using Vlookup.

For example, you have a LiteConnect data stream with survey data, and you want to match identical values in a Facebook API data stream. You can then create a widget with the survey figures from LiteConnect and the delivery figures from Facebook.

**Calculated Dimensions**

Use calculated dimensions for multiple data source unification. For example, let’s use the Vlookup weather data and Facebook delivery data. If a calculated dimension is conditioned on the presence of W or T in either dimension and assigns a new value accordingly, one value is created that is true for both sources and unifies them.

Dimension from weather data:

![LiteConnect dimension example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_lite_dim_ex.png)

Dimension from Facebook delivery data:

![LiteConnect dimension example by compaign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_lite_dim_ex2.png)

Here’s an example of a calculated dimension based on this principle:

```
if([EMSN_ATTRIBUTES] contains 'W' && [EMSN_] contains 'T')
{
return 'WT Activity';
}
else
{
     if([Campaign_Name] contains 'W' && [Campaign_Name] contains 'T')
     {
     return 'WT Activity';
     }
     else
     {
     return 'W Activity';
     }
}    
```

When viewing this calculated dimension in a widget, you can see metrics for either source per calculated dimension.

![LiteConnect view calculated dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_lite_calc_dim_ex.png)