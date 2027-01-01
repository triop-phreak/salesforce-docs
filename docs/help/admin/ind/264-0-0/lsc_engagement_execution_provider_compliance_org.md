---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10c3fcd6fd2a6fb9c0cd49a0b026cb87d8d8a8d1144ba91f268bad26ac9d18b
title: Get Your Org Ready for Provider Engagement Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85d99b4c25d88cdce12dd2668cb62d8e4df92b470116309cca749c95caa4665f
description: Before ​you start using Provider Engagement Compliance, make sure that you have the required user profiles, licenses, permission sets, and have configured tabs and quick actions.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Provider Engagement Compliance

Before ​you start using Provider Engagement Compliance, make sure that you have the required user profiles, licenses, permission sets, and have configured tabs and quick actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Create custom user profiles for sales representatives and sales managers based on the Standard User profile. Associate the profiles with the corresponding user records. See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.").
- Assign Life Sciences Commercial Admin and Life Sciences Core permission sets for admins. Assign Life Sciences Core and Life Sciences Field Sales Representative permission sets to sales representatives and sales managers. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5 "To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.").
- Restrict sales representatives from editing the Status field of an action plan by updating field-level security for the field to read only. The status of an action plan changes only through the Start, Stop, or Restart actions.
- Set up HCP accounts, territories, and provider account territory information. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
- Assign territories to the sales representatives and sales managers. Assign the sales manager to the parent territory of the sales representatives’ territory. See [Assign Users to Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&type=5&language=en_US).
- Add the Account Compliance tab in the Life Sciences Commercial App. See [Add Tabs to the Life Sciences Commercial App](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_app_add_tabs.htm&type=5&language=en_US).
- Create a field set for the Assessment Task object and include the fields that appear when sales representatives capture their observations for the compliance assessment task. See [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&type=5&language=en_US).
- Set up the Capture Compliance Activity quick action for Visit by using the Associate Care Program component. See [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&type=5&language=en_US).