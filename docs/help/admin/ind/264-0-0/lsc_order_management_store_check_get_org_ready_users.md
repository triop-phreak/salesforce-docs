---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a2213792789738fd80d7558b5f395408a3d537f226cc521dcc23ff8ceaa54d
title: Get Your Org Ready for Store Check Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_get_org_ready_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_get_org_ready_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ae4abb2043f75f912f6165f24d3269849c03255a4a512bd27c8e6f77809fc01
description: Before you start setting up Store Check for Life Sciences Cloud, make sure that you have the required profiles and permission sets.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Store Check Users

Before you start setting up Store Check for Life Sciences Cloud, make sure that you have the required profiles and permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Create Custom User Profiles for Store Check Users

Create custom user profiles for field reps and sales managers based on the Standard User profile. Associate the profiles with the corresponding user records. See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&language=en_US&type=5).

## Assign Permission Sets to Store Check Users

Using Store Check requires the Life Sciences Field Sales Representative permission set. Assign the permission set to users according to their roles. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&type=5&language=en_US).

## Assign Object-Level Access for Store Check Field Users

Field reps using Store Check need View All access to reference objects that are shared across the org, and full access to the objects where they create and update records during store visits. With this level of access, field reps can conduct store visits, complete assessments, and work with visit data in the Life Sciences Cloud mobile app.

The Life Sciences Field Sales Representative permission set requires object-level access for these objects. However, based on your business requirement, determine the access level you want to give to your field reps.

 
| OBJECT | ACCESS |
| --- | --- |
| Action Plan Templates | Read, View All |
| AssessmentIndicatorDefinition | Read |
| AssessmentIndDefinedValue | Read |
| AssessmentIndValue | Read, Create, Edit, Delete, View All |
| AssessmentTaskDefinition | Read |
| AssessmentTask | Read, Create, Edit, Delete |
| Assortment | Read, View All |
| StoreAssortment | Read |
| AssortmentProduct | Read |
| RetailStoreKpi | Read, View All |
| RetailVisitKpi | Create, Read, Edit, Delete |
| ActionPlan | Create, Read, Edit, Delete |
| AsmtIndDefExt | Read |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Read, Create, Edit, and Delete are assigned to the Life Sciences Commercial Admin profile by default. View All and Modify All aren't assigned by default; you can assign them to the admin profile as needed.

See [Manage Object Access in Object Manager](https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&type=5&language=en_US).