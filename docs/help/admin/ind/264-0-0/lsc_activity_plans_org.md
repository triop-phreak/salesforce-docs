---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d01237ce5b95687f36544efb9b2f3cbcfb31c265079185aa78feb12c3608fc4
title: Get Your Org Ready for Activity Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 234fd5c17e2cd67b24d1a22e4baaa6613923146c733cad6d2f5c73afc6c9aa21
description: Before ​you set up Activity Plans in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Activity Plans

Before ​you set up Activity Plans in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.​

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- Create custom user profiles for sales representatives and sales managers based on the Standard User profile. Associate the profiles with the corresponding user records. See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&release=264.0.0&type=5 "Before you create Customer Engagement user records, create custom profiles for admins and standard users by cloning the System Administrator or Standard User profile.").
- Assign the Life Sciences Core and Life Sciences Field Sales Representative permission sets to sales representatives and sales managers. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&release=264.0.0&type=5 "To work with Life Sciences Cloud for Customer Engagement, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set.").
- Set up HCP accounts, territories, and provider account territory information. See [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
- Associate the HCP accounts with an active, primary healthcare specialty. See [Create Care Specialty Records](https://help.salesforce.com/s/articleView?id=ind.lsc_create_care_specialties.htm&release=264.0.0&type=5 "Healthcare providers can have multiple specialties and subspecialties. Create care specialty and healthcare provider specialty records to represent them. You can also classify specialties and subspecialties using taxonomy records.").
- Assign territories to the sales representatives and sales managers. You must assign the sales manager to the parent territory of the sales representatives’ territory. See [Assign Users to Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&type=5&language=en_US).
- Make sure the Activity Plan trigger handlers are active. For details of each trigger handler, including descriptions, and trigger conditions, see the ActivityPlan and ActivityPlanTerritory tables in [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.").
    - ActivityPlanTerritoryValidationHandler
    - ActivityPlanValidationHandler
    - ActivityPlanTerritoryModHandler
    - ActivityPlanTerritorySharingHandler
    - PAPATerritoryUpdateHandler
    - PAPAApproveProcessHandler