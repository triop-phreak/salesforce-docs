---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb91008df6d9d9a3d5b97076b36a4a42e17ca0483b4596fbaabd6121c5d2b5b
title: Prepare Your Org for Financial Services Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_prepare_org_fncl_svcs_intl_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prepare_org_fncl_svcs_intl_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22cbc63a3bc245ce2f5ecb23ae63e00411b1d50630b193eee003f0ec1f80a51c
description: After you turn on Financial Services Initial Setup, complete the manual configuration steps in Setup to provision access for your lending, service, and advisory teams.
products:
  - Financial Services
release: "264"
---
# Prepare Your Org for Financial Services Initial Setup

After you turn on Financial Services Initial Setup, complete the manual configuration steps in Setup to provision access for your lending, service, and advisory teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

Complete these steps to prepare your org for financial services and provision user access.

1. Grant admins the permission sets to configure Financial Services Cloud features. See [Assign User Access for Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_user_access_fncl_svcs_intl_setup.htm&release=264.0.0&type=5 "After you turn on Financial Services Initial Setup, assign the permission set licenses to the admins and users who set up and use Financial Services Cloud.").
2. Open the adoption paths document to understand recommended implementation journeys. See [Adoption Paths](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/financial_services_adoption_path.pdf).
3. Turn on person accounts so individuals map cleanly to Financial Services data models and household relationships. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&type=5&language=en_US).
4. Define baseline profiles for each persona, such as advisor, banker, and relationship manager, with object and app access that matches your policy. See [Create Profiles](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_advisor_profile.htm&type=5&language=en_US).
5. Add permission sets for feature-specific access to Financial Services Cloud. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
6. Bundle permission sets into groups that match job functions to simplify assignments as you scale. See [Create a Permission Set Group](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create.htm&type=5&language=en_US).
7. Create or import users, assign the right profile, and add permission set groups for Financial Services Cloud. See [Create Users in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_user.htm&type=5&language=en_US).
8. Refine tab sets, app visibility, and navigation menus so each persona lands on the right apps and objects. See [Configure Navigation to Individual and Group Profiles](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_redirect_nav_to_client_hh_profiles.htm&type=5&language=en_US).
9. Map Lightning record pages, app defaults, and activation rules to your layout and persona design. See [Lightning Pages for Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_lightning_pages_setup.htm&type=5&language=en_US).
10. Define which fields, related lists, and actions appear on Lightning page layouts for each object and profile. See [Page Layouts and Global Actions in Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_page_layout_global_action_setup.htm&type=5&language=en_US).