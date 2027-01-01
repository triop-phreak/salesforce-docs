---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d64736985512312f002a03fb8a884f0d35ff2241e921a0ec17a7b6d9ea2d45
title: Set Up Engagement Channel Types in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_engagement_channel_types_in_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_engagement_channel_types_in_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e9db7d9d8ec3eca46519c8a4c12ddf9950fb9add9d651d441ab358e7f62b2b3
description: Engagement channel types store the channels that the staff use to meet learners. If you're migrating data from Student Success Hub, to use appointments with Education Cloud, create engagement channel types.
products:
  - Education
release: "264"
---
# Set Up Engagement Channel Types in Education Cloud

Engagement channel types store the channels that the staff use to meet learners. If you're migrating data from Student Success Hub, to use appointments with Education Cloud, create engagement channel types.

1. From Setup, click **Developer Console**.
2. Click **Debug**, and then click **Open Execute Anonymous Window**.
3. Enter and run this code for the video engagement channel type:
    
    ```
    EngagementChannelType newType1 = new EngagementChannelType();
    newType1.Name = 'Video';
    newType1.IsActive = true;
    newType1.ContactPointType = 'Video';
    newType1.UsageType = 'Salesforce Scheduler';
    insert newType1;
    ```
4. Enter and run this code for the phone engagement channel type:
    
    ```
    EngagementChannelType newType2 = new EngagementChannelType();
    newType2.Name = 'Phone';
    newType2.IsActive = true;
    newType2.ContactPointType = 'Phone';
    newType2.UsageType = 'Salesforce Scheduler';
    insert newType2;
    ```
5. Enter and run this code for the in-person engagement channel type:
    
    ```
    EngagementChannelType newType3 = new EngagementChannelType();
    newType3.Name = 'In Person';
    newType3.IsActive = true;
    newType3.ContactPointType = 'InPerson';
    newType3.UsageType = 'Salesforce Scheduler';
    insert newType3;
    ```