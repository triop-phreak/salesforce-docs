---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8528c84e0c612b96bf2a56919928f9088dcc0d72c83c66937d12e3e230288cf0
title: Grouping Delivery Data in the Media Transparency Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mtc_grouping_delivery_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mtc_grouping_delivery_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d0b50831c672a4aaa047a84e7c3090de86536cf6b339676d61a2d1364e0ae2a
description: Learn about grouping delivery data in the Media Transparency Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Grouping Delivery Data in the Media Transparency Center

Learn about grouping delivery data in the Media Transparency Center.

When looking at Buy Data in the IO or Media buy level, the delivery data can sometimes be grouped under the 'Other' Entity.

![Delivery data grouped under Other](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/mtc/mtc_grouped_other.png)

This happens when the delivery data is relevant for a date range no IO is linked to.

![Delivery data for a date range](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/mtc/mtc_other_deliv_data.png)

To further inspect the matter and make sure this is indeed an IO date range matter, create a report, pivot table, or table widget with the following fields: Day, Media Buy Name/Key, IO key, IO start date, IO end date, and Impressions.

You get the following:

![Other group showing dates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/mtc/mtc_other_grouped_dates.png)

In this example, you can see that for the same media buy key, the data in some of the days is attributed to a real IO, and starting September 11, the data is attributed to 'Other'. Notice that the IO end date is September 10, therefore, this data is out of the IO's date range.