---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c9950251e72719c9d664fb1b491b196a95337311492e097fce5fc514eb7027a
title: Currency Data Type in Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_currency_datatype_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_currency_datatype_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f768b3e847d7972dd53af3b751a655accdcbcd0c3340a6f5ae903322537197c8
description: You can use the currency data type to convert currency when performing aggregations and creating the required groups in segmentation filters.
products:
  - Data 360
release: "264"
---
# Currency Data Type in Segmentation

You can use the currency data type to convert currency when performing aggregations and creating the required groups in segmentation filters.

Make sure that the default currency conversion data model object (DMO) includes all required conversion rates. This ensures accurate results. If the conversion rates are missing from the currency conversion DMO, you could get incorrect results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

The currency data type is not currently supported in segments created using API.

## Currency Attribute in Filters

You can segment your data by using the currency data type attribute. When creating a filter, you select a currency code from the currency dropdown menu. This currency code is used to normalize the data.

## Example

If your filter condition is Order Total = $500 and the Income attribute contains values in multiple currencies, all values are converted to USD (the currency selected in the filter), using the currency conversion DMO. After the conversion, the filter condition is applied to the segment.

![A screenshot to illustrate the usage of the currency data type in Segment filter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/seg_filter_currency_datatype.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

There can be some mismatch between the segment count and segment publish results when a filter currency field is used.

## Currency Attribute in Aggregations

When performing aggregation operations such as sum or average with a currency attribute, you select a currency code from the currency dropdown menu. This currency code is used to normalize the data before carrying out the aggregations.

![A screenshot illustrating the usage of the currency data type in aggregations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Segment_aggregation_currency.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

- No implicit currency conversion occurs as part of any other operation.
- Rounding errors during currency conversions can sometimes lead to inaccurate results in segmentation.