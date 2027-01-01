---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b2f8c9ec8fb2799d097c040c2d551fc2eccd97850a9154868e75300573631eb
title: Set Up Einstein Relationship Insights on ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_admin_setup_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_admin_setup_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff6a5e4d378525e6954dcccc7728ffe65630c5d35ecd90ed76c00013ed9b2215
description: To view insights from Einstein Relationship Insights on ARC, you must set up Insights on ARC.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Einstein Relationship Insights on ARC

To view insights from Einstein Relationship Insights on ARC, you must set up Insights on ARC.

Before you start, ensure that the Financial Services Cloud (FSC) package is installed and person accounts are configured. Also ensure that you configure a person account as the Additional Person Record Object in the Einstein Relationship Insights setup page.

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select one of the two permission sets based on the Add-on license.
    1. If you selected the Einstein Relationship Insights Growth license, click **ERI Growth User**.
    2. If you selected the Einstein Relationship Insights Starter license, click **ERI Starter User**.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the user you want to grant access to ARC, and click **Next**.
6. Click **Assign**.
7. Navigate to the object whose page layout has ARC, and from Setup, click **Edit Page**. For example, if you have the ARC layout on the Accounts page, navigate to the Accounts page.
8. Drag the ARC Einstein Relationship Insights component to the page.
9. Save your changes.
10. Navigate to the page with ARC and refresh the page.
11. To view the insights from Einstein Relationship Insights on ARC, click the Insights tab on ARC.

#### See Also

- [Configure Person Accounts in Financial Services Cloud](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_enable_person_acct.htm?)
- [Relationships in Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.concept_growthuser_explore_reln_arc.htm&type=5&language=en_US)