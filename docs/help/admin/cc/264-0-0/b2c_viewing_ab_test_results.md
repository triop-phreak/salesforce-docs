---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fefe77084df590eb88b082f35d06a76000ebb6a4ade54fdab6addaec4c69a8f4
title: View A/B Test Results for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_viewing_ab_test_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_ab_test_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbcc49ee0d0a7a478fabaca796e4fd12f4aeaad81cf21d628ffecd1ad64107d1
description: View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# View A/B Test Results for B2C Commerce

View the results of an A/B test to compare the control and test groups, and learn when a result is statistically significant.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. On the A/B testing list page, click the ID of a test.
3. On the A/B test details page, click the **Results** tab.
    
    The A/B test Results page opens with the key metric at the top of the list.
4. **Optional:** To analyze the results in a spreadsheet application, click **Download CSV**.

Before you draw conclusions from the results, understand two key concepts: _confidence level_ and _statistical significance._

Read the Results Page

On the **Results** tab, B2C Commerce lists each metric with the values for the control group and each test segment. The key metric is at the top of the list. B2C Commerce calculates a confidence level for each comparison. Visual indicators highlight the best-performing segments. Test data appears when every test segment has at least one data point. To copy the results to the clipboard, click **Copy Results**.

Statistical Significance

The point at which a test reaches statistical significance depends on several factors. For example, the lower your traffic, the longer it takes to reach statistical significance.

In statistics, statisticians consider a result _statistically significant_ if it's unlikely to have occurred by chance. For example, you run an A/B test that includes 500 customers. The test showed that the _average order value_ for September was 30% higher with an autumn-colored banner than with a dark-colored banner. Though the results can be statistically significant, is the difference important? Tests of significance include effect-size statistics, which approximate the size and thus the practical importance of the difference. Statisticians call the amount of evidence required to accept that an event is unlikely to have arisen by chance the confidence level.

Compare the metrics and values of the control and test groups on the **Results** tab. B2C Commerce calculates the confidence level, which indicates the likelihood that these differences result from your change in site experience and not from random chance. When the confidence level reaches 95%, the result is statistically significant.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The statistical significance testing procedure assumes that you set the sample size before you start the test. Therefore, your initial results can vary until you reach the sample size. Remember this when you receive an email notifying you that your confidence level reaches 95%.

In the banner-color example, if the B2C Commerce-computed confidence level reaches 95%, consider the test result statistically significant. The merchandising team can use an autumn-colored banner in September, with a high degree of confidence that it drives better results than a dark-colored banner.

Confidence Level Email

The system sends an email to recipients configured on the A/B test if it reaches a 95% confidence level for its key metric. The test continues to run after the system sends the email, so the confidence level can dip below 95% after the email sends. The email sends only once to prevent duplicate emails if the confidence level changes from 95% to 94% and then back to over 95%.

Best Practices for Running a Test

Follow these practices when you run an A/B test in B2C Commerce:

- Pause a long test for a few days during a short-term promotion to avoid skewing the data based on the traffic.
- Don't finish a test too early. Make sure that the test reaches statistical significance or that the results are clear.
- Check the test at predetermined times to decide whether to continue based on results.
- Beware of the never-ending test. Consider every test an opportunity to learn, and don't spend time on a test that isn't yielding results.
- Trust the data you collect. Don't reject the results because you don't believe them. Remember that you tested to learn how customers actually behave.
- Testing for conversion optimization is a long-term commitment, so make A/B testing part of your long-term marketing strategy.

If a test segment produces the results you want, you can apply its experience to your storefront. See [Deploy A/B Test Experiences to Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_deploying_a_test_segment.htm&release=264.0.0&type=5 "After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.").

#### See Also

- [A/B Test Key Metrics for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_metrics.htm&release=264.0.0&type=5 "B2C Commerce A/B testing collects basket, checkout, order, revenue, and discount metrics for each test segment. The key metric you choose appears at the top of the test results and triggers the confidence level email.")
- [Deploy A/B Test Experiences to Your Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_deploying_a_test_segment.htm&release=264.0.0&type=5 "After an A/B test for B2C Commerce produces the results you want, deploy the experience to your storefront by adding it to a campaign. Deploy the experience on a staging instance, not on production. Then replicate the change to production.")
- [Manage A/B Tests for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5 "Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.")