---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61947259953853106845b03c60bbfbaa6f4dad0060740a1a15c7708e5f823956
title: View Triggered Campaign Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e3a48adbdc111ad4074f9cfa153692c010c8e3fba46c7112763c7a7df839ddf
description: Get insights on campaign performance and the impact on revenue and conversions. You can also see a breakdown of each phase of the triggering process to troubleshoot a failed trigger.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View Triggered Campaign Statistics

Get insights on campaign performance and the impact on revenue and conversions. You can also see a breakdown of each phase of the triggering process to troubleshoot a failed trigger.

To view campaign statistics for a campaign, the campaign must have recorded campaign impressions.

1. From the main navigation, in the Channels & Campaigns section, select **Triggered** | **Triggered Campaigns**.
2. Locate the campaign, and click **Statistics**.
    
    Change the time period as needed.
3. To view the number of triggers that met the profile data requirements for the campaign, go to **Total** | **Triggers** .
    
    The Eligible Triggers section shows the number of successful, disqualified, and failed triggers during the time period that you selected.
    
    Triggers can fail if there are mismatch issues with mandatory Marketing Cloud Engagement data extension fields and the data that Personalization sends. These issues can apply to data types or empty values.
4. In the **Eligible Triggers Workflow** section, view a breakdown of each phase of the triggering process to debug any failed triggers. To display a list of qualification stages, click a section of the chart.

#### See Also

- [View Detailed Statistics for Every Triggered Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_statistics.htm&release=264.0.0&type=5 "View detailed graphs and charts to get insight into the effectiveness of every triggered campaign. For example, you can see information about how the campaign affected conversions and revenue. Or, you can view revenue and purchases attributed to a campaign and see details about trigger success and failure.")
- [Campaign Statistics](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_campaign_statistics.htm&release=264.0.0&type=5 "Use Campaign Statistics to measure the impact of your campaigns. The information available on the Campaign Statistics screen helps you analyze where you can make campaign changes to improve results.")