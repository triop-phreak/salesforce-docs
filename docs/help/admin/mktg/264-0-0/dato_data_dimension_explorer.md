---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9187d2c079756a855a5f7d6d3f8441d810e089a3caee0e89c8955370b668112b
title: Dimension Explorer in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_dimension_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_dimension_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 745eba73ce4739783dbbfdc9b23b8e20e7f5da25d482d7a8ad8569c801d2ed4c
description: The Dimension Explorer shows the values of all the dimensions in the platform and the origin of these values. Use the Dimension Explorer when you need to troubleshoot dimension issues so you can get to the root of the problem.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Dimension Explorer in Marketing Cloud Intelligence

The Dimension Explorer shows the values of all the dimensions in the platform and the origin of these values. Use the Dimension Explorer when you need to troubleshoot dimension issues so you can get to the root of the problem.

When you discover an issue, you can go to the Dimension Explorer. For example, when looking at a dashboard you notice the site name is wrong.

![dimension\_explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_dimension_explorer.png)

By going to the Dimension Explorer you can find the dimension with the incorrect value and discover its origin. You can then go to the data stream where the error occurred, fix the site name (usually this is due to a wrong formula) and then reprocess the data. This can take time and sometimes the issue occurs in more than one data stream. You can also manually update the site name in the Dimension Explorer and this fixes the issue instantly.

- **[Use the Dimension Explorer to Explore and Fix Data Issues](https://help.salesforce.com/s/articleView?id=mktg.dato_data_dimension_explorer_use.htm&release=264.0.0&type=5)**  
    When you encounter issues with dimensions, for example an incorrect value, use the Dimension Explorer to find out what happened. Search for the dimension, discover where the issue stems from and then fix the issue instantly.