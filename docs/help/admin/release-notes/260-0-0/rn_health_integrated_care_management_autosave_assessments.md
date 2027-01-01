---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7e8f1f78ed8e8e34447358cd4471622260fd0f591b6ba239c0c085e520fbe4
title: Prevent Data Loss by Automatically Saving Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_health_integrated_care_management_autosave_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_integrated_care_management_autosave_assessments.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33af9dcc865674dce31bbe5a411acdfcf5ae3a055c1f6ec29c57f0876b2c8c95
description: Help care managers administer assessments without worrying about data loss with autosave for Discovery Framework-based internal assessments and MCG assessments. As care managers enter assessment responses, the assessment is automatically saved every few seconds. They can also leave the assessment and later resume exactly where they left off, as the assessment is saved with an In Progress status.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prevent Data Loss by Automatically Saving Assessments

Help care managers administer assessments without worrying about data loss with autosave for Discovery Framework-based internal assessments and MCG assessments. As care managers enter assessment responses, the assessment is automatically saved every few seconds. They can also leave the assessment and later resume exactly where they left off, as the assessment is saved with an In Progress status.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Health Cloud.

**Who:** This feature is available to users with the Industries Assessment and Omnistudio User permission sets.

**How:** To enable autosave for MCG assessments, from Setup, go to the Integrated Care Management Settings page, and turn on Autosave MCG Assessments. To enable autosave for Discovery Framework-based internal assessments, go to the Assessment Settings page in the Discovery Framework section, and turn on Save Actions. Open the Omniscript of the internal assessment you want to enable autosave for and select Autosave Assessmment Progress under Save Options in the properties panel.

#### See Also

- [_Salesforce Help_: Enable Autosave for MCG Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_autosave_mcg_assessments.htm&language=en_US)
- [_Salesforce Help_: Configure Autosave for Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_autosave.htm&language=en_US)