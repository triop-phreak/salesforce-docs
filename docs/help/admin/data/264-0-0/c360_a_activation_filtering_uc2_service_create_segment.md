---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bf973c3c296d589a4592e8a95664f43eda3c8a6aee6b590627380ace78d46f7
title: Create the Audience Segment in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_uc2_service_create_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc2_service_create_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c87a8e53285256fc2010f4246cf776e59cb057e3f472c1ae27f31131a4818354
description: The audience segment consists of customers who have a high engagement rate with email campaigns. To create an automated email about new services, follow these steps in Data Cloud to create an audience segment.
products:
  - Data 360
release: "264"
---
# Create the Audience Segment in Data Cloud

The audience segment consists of customers who have a high engagement rate with email campaigns. To create an automated email about new services, follow these steps in Data Cloud to create an audience segment.

1. In Data 360, on the **Segments** tab, click **New**.
    1. For Data Space, select **default**.
    2. For Segment On, select the **Unified Individual** data model object (DMO).
    3. Name the segment New Service Promo, and add a description.
    4. Click **Next**.
2. For Publish Type, select **Standard Publish** with a publish schedule of **24 hours**.
    
    The type determines how much engagement data to use in the segment. The schedule determines how frequently to refresh the data.
3. For Publish Schedule, enter a start date and time, an expiration date, and click **Save**.
4. In the related attributes list, drag **Engagement Channel Action** to the segment canvas.
    1. For measurement, select **Count** with the operator **At Least**, and enter the value 3.
    2. Set the operator to **Is Equal To** and enter a value of Click.
5. In the related attributes list, drag **Engagement Date Time** to the segment canvas.
    1. Set the operator to **Last Number of Months** and enter a value of 3.
6. Click **Done**, and then click **Save**.