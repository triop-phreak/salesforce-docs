---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c40e751addab7d18e1936c3cd3d553d3ec5e39f4f1cb4ac4d9b62ebeb834963
title: Visualizing CRM Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_visualizing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_visualizing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aba12372d421b78a3149043f75bf26223c8b66a0eca5da37776398a3c3b73f8
description: There are different ways that you can visualize CRM data. The visualization of a type 2 dimension, such as Lead Stage, filtered for a certain date range, returns the dimension’s updated value. This is according to its last Lead Modified Date value contained within the filtered date range.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Visualizing CRM Data

There are different ways that you can visualize CRM data. The visualization of a type 2 dimension, such as Lead Stage, filtered for a certain date range, returns the dimension’s updated value. This is according to its last Lead Modified Date value contained within the filtered date range.

For example, consider this dataset.

![lead\_key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize.png)

If you filter this data to 19/10/2017, the last Lead Modified Date value contained within that date range is 19/10/2017, and the Lead Stage value that was updated for that date is 'C Lead. Therefore, the result that is returned for Lead Stage, for that date range, is 'C Lead', as shown below:

![lead\_table1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_1.png)

If you change your date filtering so that the range is now between 19/10/2017 and 23/10/2017, the last Lead Modified Date value contained within that date range is 22/10/2017 when the Lead Stage changed to ‘Working’, which is the value that’s returned as shown below:

![lead\_table\_2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_2.png)

Similarly, if the date filtering is then extended and the date range is between 19/10/2017 and 24/10/2017, the last Lead Modified Date value contained within that date range is 24/10/2017 when the Lead Stage changed to ‘Nurturing’, which is the value that’s returned as shown below:

![leads\_table3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_3.png)

Since on 24/10/2017 the Lead Status also changed its value to 'QUALIFIED', filtering the date range to start anytime after that date, such as between 25/10/2017 and 31/10/2017, returns ‘No Data’ as shown below:

![leads\_tables\_4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_4.png)

Consider the following dataset:

![lead\_tables\_2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_5.png)

Filtering the date range for Lead2 or Lead3 for any time after their Lead Modified Date, for example between 1/20/2018 and 1/10/2019 still returns these two leads as their status is set to ‘UNQUALIFIED’ as shown below:

![lead\_tables\_5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_visualize_6.png)

## Best Practices

If you’re uploading Salesforce data, use the Salesforce SOQL connector.

- Using this method is unlimited in terms of the number of rows that are returned by the query, as opposed to using the Salesforce Reports Connector, which is limited to 2,000 rows.
- As a ‘healthy’ setup, you should create one data stream for pulling the 'Historic' data from the CRM source and one data stream for updating ‘Deltas’ (changes). With the data being updated at the workspace level, this setup is easy to manage and maintain:
- Avoid using the TODAY() date function for ‘Modified Date’. This is bad practice since it increases row count and affects performance. Since hourly breakdown isn’t supported, applying TODAY() means you could potentially lose data, as there can’t be more than one row for the same lead for the same date.