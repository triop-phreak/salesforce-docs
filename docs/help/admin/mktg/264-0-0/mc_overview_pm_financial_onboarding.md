---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c89a9611ba2a54abe898bb027ef661fa2b9c522cd0faab990f2c3e355f392920
title: Configure a Financial Services Onboarding Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_pm_financial_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_financial_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b32eb6331b1eb53b00184d1dfcf4f390a91719716f0b6bef345a3c9c9499851
description: Streamline onboarding for new clients with this Package Manager solution.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Financial Services Onboarding Journey

Streamline onboarding for new clients with this Package Manager solution.

If you haven’t deployed this solution, before you begin, [deploy](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_industry_solution.htm&release=264.0.0&type=5 "Deploy an industry solution to a Marketing Cloud Engagement business unit or enterprise.") the Financial Services Onboarding solution.

1. Add subscriber data to personalize the message.
    1. In Contact Builder, select **Data Extensions**.
    2. Expand the Data Extensions folder, and select the Industry Solutions folder.
    3. Select the **Financial Services - Customer Info** data extension, and add your customer data to the relevant fields.
2. Open Journey Builder to configure the journey.
3. Rename the journey.
    1. In Journey Builder, select **Folders**.
    2. In the folder that you deployed the solution to, select **Financial Services Onboarding**.
    3. Rename the journey to reflect your campaign.
4. Configure the [API Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_admit_contacts_via_api.htm&language=en_US).
5. Customize and test all the emails in the journey using the instructions in the email templates.
6. To open a case for unhappy customers, configure a Case Activity.
7. To successfully activate the journey, [configure Journey Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_settings.htm&language=en_US).
    1. Select Contact Entry mode.
    2. Select a source for Default Email Address.
8. In the Welcome Email 3a - Survey and Welcome Email 3a - Survey Reminder emails, open the survey forms and make sure that they update the Rating field in the Financial Services - Onboarding Feedback data extension.
    
    This data extension drives the Survey Rating decision split in the journey.
9. In the Welcome Email 3b Profile Building email, open the survey form and make sure that it updates the ProfileBuildingCompleted field in the Financial Services - Onboarding Customer Info data extension.
    
    This data extension drives the Completed Profile? decision split in the journey.
10. Set a goal for your journey.
11. Activate the journey.

#### See Also

- [Industry Solutions Set Up Resources](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_solutions_resources.htm&release=264.0.0&type=5 "Review the setup resources for using package solutions with Marketing Cloud Engagement.")