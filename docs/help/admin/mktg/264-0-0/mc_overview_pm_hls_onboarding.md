---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caafad670ab0bf1ddcac414e8b9a9e906f452572fbed8bc1774440c3e6840c65
title: Configure a Health and Life Science Onboarding Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_pm_hls_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_hls_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcf6b0fda11230eb891b3d6cd15380038b54bc0efb465d38d225620d1134628d
description: Simplify renewal of financial service subscriptions or memberships with this Package Manager solution.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Health and Life Science Onboarding Journey

Simplify renewal of financial service subscriptions or memberships with this Package Manager solution.

If you haven’t deployed this solution, before you begin, [deploy](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_industry_solution.htm&release=264.0.0&type=5 "Deploy an industry solution to a Marketing Cloud Engagement business unit or enterprise.") the Health and Life Science Onboarding solution.

1. Add subscriber data to personalize the message.
    1. In Contact Builder, select **Data Extensions**.
    2. Expand the Data Extensions folder, and select the Industry Solutions folder.
    3. Select the **Subscriber Data** data extension, and add your subscriber data to the relevant fields.
2. Open Journey Builder to configure the journey.
3. Rename the journey.
    1. In Journey Builder, select **Folders**.
    2. In the folder that you deployed the solution to, select **Health and Life Science Welcome and Onboarding**.
    3. Rename the journey to reflect your campaign.
4. If you don’t want to use the default entry source, select the **Data Extension** entry event.
5. Click **Schedule** and specify how often to run the journey.
6. Customize and test all the emails in the journey using the instructions in the email templates.
    
    You can use the Thank You for Verifying CloudPage for registration confirmation.
7. Set a goal for your journey.
8. Activate the journey.

#### See Also

- [Industry Solutions Set Up Resources](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_solutions_resources.htm&release=264.0.0&type=5 "Review the setup resources for using package solutions with Marketing Cloud Engagement.")