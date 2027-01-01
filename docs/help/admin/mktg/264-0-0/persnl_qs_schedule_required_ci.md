---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f08a7f33da20dc5d45bbe74d8bc4f2b44bebaf0fcf23682057a9c64042425ee
title: Schedule Required Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_schedule_required_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_schedule_required_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c6b1ad88d7c8f34b7336e1f46fb3658c26f19f6245a08a31333af360402650
description: After the calculated insights from the data kit are available, you must schedule them to run periodically. This data is used to generate the metrics that measures and populates the personalization pipeline intelligence dashboard. A Data 360 Admin can complete this task in the Data 360 app.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Schedule Required Calculated Insights

After the calculated insights from the data kit are available, you must schedule them to run periodically. This data is used to generate the metrics that measures and populates the personalization pipeline intelligence dashboard. A Data 360 Admin can complete this task in the Data 360 app.

1. In Data Cloud, on the Calculated Insights tab, click **New**.
2. From the Data Space dropdown, select a data space.
    
    You can use only the data spaces that you have access to. Only the objects that are included in the data space are available to create a calculated insight.
3. Select how you want to create the calculated insight.
    - **Create with Builder**—If selected, select the required objects, add the aggregate node and measure, apply the aggregate node, and then click **Save and Run**. Enter the calculated insight name, and click **Next**.
    - **Create with SQL**—If selected, enter the new insight SQL expression, and then click **Activate**.
4. From the Schedule dropdown, select a schedule.
    
    The user's time zone is used to determine the calculated insight schedule.
5. Select the start date and time of the schedule.
6. Click **Enable**.

#### See Also

- [_Salesforce Help:_ Schedule a Calculated Insight in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_a_calculated_insight_in_data_cloud.htm&language=en_US)