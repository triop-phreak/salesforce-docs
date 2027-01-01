---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e93172bc16959461d2804cb313305523491fa8d6ff539e7bb2ed46fc3c36688
title: Create the Audience Segment in Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_uc1_contract_create_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc1_contract_create_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c8a2b8128fbde889cddd9e0781d6dd34a1a5b369ed9dea421ff216347909ca
description: The audience segment consists of the decision-makers who have a contract expiring within 4 months. Create a reminder email about the upcoming contract renewal.
products:
  - Data 360
release: "264"
---
# Create the Audience Segment in Data Cloud

The audience segment consists of the decision-makers who have a contract expiring within 4 months. Create a reminder email about the upcoming contract renewal.

1. In Data 360, on the **Segments** tab, click **New**.
    1. For Data Space, select **default**.
    2. For Segment On, select the **Account** data model object (DMO).
    3. Name the segment Upcoming Contract Renewals, and add a description.
    4. Click **Next**.
2. For Publish Type, select **Standard Publish** with a publish schedule of **24 hours**.
    
    The type determines how much engagement data to use in the segment. The schedule determines how frequently to refresh the data.
3. For Publish Schedule, enter a start date and time, an expiration date, and click **Save**.
4. In the related attributes list, drag **Contract Expiration Date** to the segment canvas.
    1. For measurement, select **Count** with the operator **At Least**, and enter the value 1.
    2. For Contract Expiration Date, set the operator to **Next Number of Months** and enter a value of 4.
5. Click **Done**.
6. Click **Save**, and then click **Done**.