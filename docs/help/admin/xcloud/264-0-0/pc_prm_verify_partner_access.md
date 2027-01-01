---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857be6d9778cc2f802fe1a427b7f893f7bb0ccd5ceb342ba531ad4edd4c729a7
title: Verifying Object, Field, and Record Access for Partner Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_prm_verify_partner_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_prm_verify_partner_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d428180d3e7c6247a89cfd338dc76afad61936ea93dc5124add68e0c30da1d5
description: For partner users to export records, partners must have permission to access the record from the vendor’s Experience Cloud partner site. Before you begin Partner Connect setup, we recommend that vendor admins check that partner users have the level of access that the vendor wants.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Verifying Object, Field, and Record Access for Partner Users

For partner users to export records, partners must have permission to access the record from the vendor’s Experience Cloud partner site. Before you begin Partner Connect setup, we recommend that vendor admins check that partner users have the level of access that the vendor wants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

We recommend that vendor admins verify partner access to vendor records that’s provided in any of these ways.

- Verify that the objects and fields that you want to share aren’t encrypted. See [Set Up Your Encryption Policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&type=5&language=en_US).
- Verify that [object permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US) and [field permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) provide the access that you expect. Partner users must have at least Read permission on the objects you’re integrating to be able to see and export records on that object.
- Verify that navigation to the shared objects is available from the vendor’s Experience Cloud partner site. See [Enable Objects for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=experience.networks_enable_cases_for_external_users.htm&type=5&language=en_US).
- Verify that account relationship sharing rules provide the access that you expect. Use account relationship sharing to define the criteria for partner users to access specific records on an object. See [Account Relationships and Account Relationship Data Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.networks_partner_account_relationships_and_sharing.htm&type=5&language=en_US).

After vendor and partner admins complete the Partner Connect setup prerequisites, the vendor admin can kick off the Partner Connect setup process.