---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd15520f687856e2e7aef76f1ae4d05bca601de330ceede7c7abcb5278db3e1e
title: Deploy A/B Test Experiences to Your Storefront
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_deploying_a_test_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_deploying_a_test_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7681bf4f1c208afe7e5ede00a8c762dce331f5f7fa5479384377f2d377029eaa
description: After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Deploy A/B Test Experiences to Your Storefront

After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If the results of an A/B test are statistically significant, consider applying the changes from the winning test segment to your site. For more about statistical significance, see [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.").

You can also deploy a segment's experience if the test doesn't reach a 95% confidence level, for example at 90% or 85%.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. On the A/B testing list page, click the ID of a test.
3. On the A/B test details page, click the **Results** tab.
4. On the A/B test Results page, identify the test segment that produces the best results.
5. In the Test Results card, click **Deploy**, and select the test segment to deploy.
6. Deploy the test segment to a new campaign or an existing campaign.
    
    | Option | Steps |
    | --- | --- |
    | New Campaign | Click **New Campaign**. On the New Campaign page, complete the fields: **Campaign ID** (required), **Enable Campaign**, **Description**, **Start Date & Time** or **No Start Date**, and **End Date & Time** or **No End Date**. If your instance supports in-store campaigns, the page also shows the **Applicable To** options **Online** and **In-store**. The page title identifies the test segment that supplies the qualifier and experiences for the new campaign. Click **Save**. |
    | Existing Campaign | Click **Existing Campaign**, and then select the campaign in the campaign selector. The test segment deploys to the campaign immediately, and a notice confirms the deployment. |
7. Replicate the change to production.
    
    Deploying on a staging instance doesn't change your production storefront until you replicate the campaign. See [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.").

#### See Also

- [View A/B Test Results for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5 "View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.")
- [Create a Campaign in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_campaign.htm&release=264.0.0&type=5 "A campaign acts as a wrapper for your promotions and qualifiers. When you create a campaign, define a schedule and qualifiers for an entire group of promotions or slot configurations.")
- [Data Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication.htm&release=264.0.0&type=5 "Data replication copies data, metadata, and files from staging to a development or production instance.")