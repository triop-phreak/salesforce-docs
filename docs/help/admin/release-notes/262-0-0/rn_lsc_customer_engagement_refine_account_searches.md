---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0e5f9bcc0bf2fffbf933f9727c77693221a6ece176cafbe7957a16330a9472
title: Identify Institutional Doctor Accounts Accurately
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_refine_account_searches.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_refine_account_searches.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a7b108d470fb4137ef692f204bfc493dc5aa42c64f37d56c7bb9be794817f98
description: To prevent misclassification, Salesforce excludes Institutional Doctor (Ins Doc) records from healthcare organization (HCO) search results by default. Configure a search filter to help sales rep accurately locate Ins Doc accounts. To uphold data governance, restrict sales reps from manually creating Ins Doc accounts or deleting active affiliations.
products:
  - Cross Cloud
release: "262"
---
# Identify Institutional Doctor Accounts Accurately

To prevent misclassification, Salesforce excludes Institutional Doctor (Ins Doc) records from healthcare organization (HCO) search results by default. Configure a search filter to help sales rep accurately locate Ins Doc accounts. To uphold data governance, restrict sales reps from manually creating Ins Doc accounts or deleting active affiliations.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**How:** To configure the search filter, from the Institutional Doctor Account Settings in the Admin Console, add the Ins Doc record type to search selected values.

To restrict users from creating Ins Doc accounts, from the Institutional Doctor Account Settings in Admin Console, select **Restrict users from creating accounts**.

#### See Also

- [_Salesforce Help_: Configure Ins Doc Account Search Filter](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_configure_search.htm&language=en_US)