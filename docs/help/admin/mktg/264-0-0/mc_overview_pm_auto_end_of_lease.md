---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc556da45a8128bbaa7b7371a3eddd9481202f68feb055ed5604b7f25e3c6d1c
title: Configure an Auto End-of-Lease Re-Engagement Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_pm_auto_end_of_lease.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_auto_end_of_lease.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e89bfbc1d5693b76b7009eb7a72b54c35e9ae5e74fd2fd282c5a9af732841983
description: Re-engage a customer whose lease ends soon to consider a new vehicle with this Package Manager Solution.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure an Auto End-of-Lease Re-Engagement Journey

Re-engage a customer whose lease ends soon to consider a new vehicle with this Package Manager Solution.

Before you start, [deploy](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_industry_solution.htm&release=264.0.0&type=5 "Deploy an industry solution to a Marketing Cloud Engagement business unit or enterprise.") the auto End of Lease Re-Engagement solution.

1. To support personalization, customize the data extension with your customer data.
    1. In Contact Builder, select **Data Extensions**.
    2. Expand the Data Extensions folder, and select the Industry Solutions folder.
    3. Select the **Finance Lease Data** data extension, and add your customer’s data to the relevant fields.
2. Rename the Auto End of Lease Re-Engagement journey.
    1. Open Journey Builder and select **Folders**.
    2. Select the folder that you deployed to, and then select **Auto End of Lease Re-Engagement**.
    3. Rename the journey to reflect your brand.
3. To change the entry source from the default Finance Lease Data data extension, select the **Data Extension** entry event.
4. To schedule when your entry event runs, click **Schedule**.
5. To customize and test all the emails in the journey, use the instructions in the email templates.
6. Ensure that your appointment booking landing page updates the Vehicle\_Inspection\_Booked field in the Inspection Scheduled decision split.
7. [Set a goal for your journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_define_goal.htm&language=en_US), and then activate it.