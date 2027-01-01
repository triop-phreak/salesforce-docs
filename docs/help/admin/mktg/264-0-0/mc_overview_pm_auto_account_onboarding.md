---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 222b8b3a8270eea443a20c7b7f33435e7fc5a3a33689f08658bcaba38c46d3e9
title: Configure an Auto Account Onboarding Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_pm_auto_account_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_auto_account_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4dfb05d2b3bd84c0c4f9f47e92ae879cf8a3458aa9729647466888c66045d6
description: Onboard a new car buyer while verifying their customer information. Drive personalized and targeted content in future communications with this Package Manager solution.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure an Auto Account Onboarding Journey

Onboard a new car buyer while verifying their customer information. Drive personalized and targeted content in future communications with this Package Manager solution.

Before you start, [deploy](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_industry_solution.htm&release=264.0.0&type=5 "Deploy an industry solution to a Marketing Cloud Engagement business unit or enterprise.") the Auto Account Onboarding solution.

1. To support personalization, customize the data extension with your customer data.
    1. In Contact Builder, select **Data Extensions**.
    2. Expand the Data Extensions folder, and select the Industry Solutions folder.
    3. Select the **1 OEM Welcome Data** data extension, and add your customer’s data to the relevant fields.
2. Rename the Auto Account Onboarding journey.
    1. Open Journey Builder and select **Folders**.
    2. Select the folder that you deployed to, and then select **Auto Account Onboarding**.
    3. Rename the journey to reflect your brand.
3. To change the entry source from the default 1 OEM Welcome Data data extension, select the **Data Extension** entry event.
4. To schedule when your entry event runs, click **Schedule**.
5. To customize and test all the emails in the journey, use the instructions in the email templates.
6. Review the Welcome & Verify Email 1b and Welcome & Verify Email 1c emails and make sure that the decision splits use the Clicks metric.
7. [Set a goal for your journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_define_goal.htm&language=en_US), and then activate it.