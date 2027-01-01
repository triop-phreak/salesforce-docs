---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e7b4ca370f988b124539872dfb34e209712ea672c920c2a6399b26b19256679
title: Cumulus Uses Data 360 Data Throughout Marketing Cloud Engagement to Create Event-Triggered Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcdf_cumulus_uses.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcdf_cumulus_uses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e90303114205da820f851555f9624a74ce82948a831ee153d9f6c9373580ddd
description: Now that the team at Cumulus Bank and Financial Services has set up their Marketing Cloud Engagement data foundation, their data from Data 360 can be used throughout Engagement in a scalable, reusable way.
products:
  - Data 360
release: "264"
---
# Cumulus Uses Data 360 Data Throughout Marketing Cloud Engagement to Create Event-Triggered Journeys

Now that the team at Cumulus Bank and Financial Services has set up their Marketing Cloud Engagement data foundation, their data from Data 360 can be used throughout Engagement in a scalable, reusable way.

1. In Marketing Cloud Engagement, navigate to **Journey Builder**.
2. Click **Create New Journey**.
3. Select **Multi-Step Journey** and click **Create**.
4. For the Entry Source, drag the **Data Extension** activity to the canvas.
5. Select the **New Auto Policyholders** data extension, and click **Done**.
6. Set the journey schedule to **Recurring** and **Evaluate New Records Only**.
7. To make an outline of the 30-day onboarding journey, drag the required activities to the canvas.
8. Configure the activities in the journey.
9. To personalize the email contents, use the journey personalization tool to select the attributes that come with the New Auto Policyholders data extension.
10. For Decision Splits and Exit Criteria, use the attributes from the Individual and Unified Individual portions of the data foundation to build your expression.
    
    ![contact builder screen showing data extension relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/decision_split_cumulus.png)
11. In Journey Settings, for Contact Entry mode, select **No re-entry**.
12. Click **Summary** and then click **Done**.
13. Review your journey and click **Save**.
14. To ensure that all the information has been completed, click **Validate**.
15. Click **Activate**.