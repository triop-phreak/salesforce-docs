---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d272fa46b824f8f660f94a640b95241d0d32286c312c30a7e98f249daf67a16b
title: A/B Testing for B2C Commerce Known Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07833013a8a4dab6ab49e527ae72224163726cc160846ba20cd0cf88f1ff5ccc
description: Known issues affect how B2C Commerce assigns shoppers to A/B tests, counts metrics, and applies test experiences. Review them before you interpret test results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Testing for B2C Commerce Known Issues

Known issues affect how B2C Commerce assigns shoppers to A/B tests, counts metrics, and applies test experiences. Review them before you interpret test results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Visitor Metric Counts a Shopper Twice After Logout

B2C Commerce can count the same shopper as two visitors. For example, an A/B test has _Everyone_ as the assigned customer group. A registered customer places an order, logs out, and then places another order as a guest. When the customer logs out, B2C Commerce treats them as a new anonymous visitor. It increments the _visits_ and _visitors_ metrics and evaluates the customer again for A/B test participation. If the customer qualifies for the test, B2C Commerce generates participation data for the new visit. So B2C Commerce counts the customer twice, even though they use the same PC in the same session. A customer who checks out only as a guest is counted once, no matter how many orders they place.

This can skew the metrics, because B2C Commerce doesn’t know how many registered customers will log out and then check out as a guest.

Can't Add a Campaign or A/B Test Schedule to a Content Slot

Users occasionally get confused about why they can’t configure a campaign within the Business Manager Content Slot module. This is by design because users who have permission to access the Content Slot module don’t always have permission to access the Campaigns module. You can only create campaigns and A/B tests if you have permission to access the Business Manager Campaigns module.

**What to do:** Ask someone who has permission to access the Campaigns module to create the campaign or A/B test.

A/B Test Experiences Don't Appear on Page Designer Category Pages

A/B test experiences are not applied to category pages rendered by Page Designer. Categories must use the standard controller-based rendering path for A/B test experiences to take effect.

**What to do:** Remove the Page Designer page assignment from the affected category so it uses the standard rendering path.

A/B Test Metrics Are Inconsistent When Tracking Changes Mid Session

If site code or a consent tool changes a shopper's tracking value mid session, the A/B Test Metrics show a slight inconsistency. Changing tracking mid session can also cause a shopper's page to appear as though it's still tracking. For how the tracking value is set, see [Set Privacy Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_privacy_preferences.htm&release=264.0.0&type=5 "When shoppers visit a Salesforce B2C Commerce storefront, connected systems can collect and process their behavior and personal data to enhance the shopper experience. However, some shoppers can decide that they don’t want the merchant to collect their personal information.").

**What to do:** Refresh the page.

Participant Records Disappear After a Shopper Data Deletion Request

B2C Commerce shopper data deletion requests cascade to A/B test participant records. When a shopper requests to have their records deleted from the system, all the shopper's A/B test participant records are deleted.

A/B Test Statistics Don't Update for Failed Orders That You Reopen

B2C Commerce doesn't update A/B test statistics for orders that originally failed and that you later manually open in Business Manager.

A/B Test Metrics Don't Match External Analytics Tools

Each analytics tool has its own, usually proprietary, way of tracking the storefront. B2C Commerce can't see the logic of external analytics tools, so we can't help you compare metrics. These common causes can explain the discrepancies:

- If multiple A/B tests run concurrently, the shopper enters the first test that they qualify for, usually when they land on the homepage or category page. Once assigned, the shopper is omitted from any other A/B tests. This omission can cause external tools to show more visits to the pages of your other tests, even though only a subset of those shoppers actually receives the test, and B2C Commerce tracks only them.
- If the participation trigger is Per Session or Per Customer, B2C Commerce reconsiders the shopper for an A/B test each time they return to the site.
- Bot traffic can skew A/B test results compared to other analytics tools.

#### See Also

- [Custom A/B Testing and Caching for Developers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5 "To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.")
- [Manage A/B Tests for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_management.htm&release=264.0.0&type=5 "Manage existing A/B tests by changing the configuration, or copying, deleting, pausing, stopping, or extending the test.")