---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268732b95cfc876cd4c96058002dc458f4c95c64dc85172de8aabe97c7c5f48a
title: Get Your Org Ready for Institution Doctor Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_account_management_ins_doc_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_management_ins_doc_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42969756ca48b83fe0ff36b51f00c0a970ad2f1b4c90497768d7f7d253385cc7
description: Before ​you set up Institution Doctor Accounts in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Institution Doctor Accounts

Before ​you set up Institution Doctor Accounts in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Create custom user profiles for field reps and sales managers based on the Standard User profile. Associate the profiles with the corresponding user records. See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.").
- Assign the Life Sciences Core and Life Sciences Commercial Admin permission sets for admins. Assign the Life Sciences Core and Life Sciences Field Sales Representative permission sets for field reps and sales managers. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5 "To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.").
- Set up HCP accounts, territories, and provider account territory information. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
- Assign territories to the field reps and sales managers. Assign the sales manager to the parent territory of the field reps’ territory. See [Assign Users to Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&type=5&language=en_US).
- Create an Institution Doctor record type for both the Account and the Healthcare Provider objects. See [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US).