---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c643fcc3f5c93d4a38289f573b5b4c3edc0a06801210b33f6fe5f2bec1683969
title: Designate an Admin for Marketing Setup Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_marketing_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_marketing_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2139ee32763e378071f4b0a453537857c24b3a7ddfb3cc9faae7b4e49cec3bd
description: Setup and feature configuration often requires both a Salesforce admin and an Account Engagement admin. To bypass the need for multiple admins, you can create a custom permission set in Salesforce to delegate Account Engagement tasks to a marketing admin. This custom permission set grants access to all the nodes in Marketing Setup without granting full access to Salesforce Setup.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Designate an Admin for Marketing Setup Tasks

Setup and feature configuration often requires both a Salesforce admin and an Account Engagement admin. To bypass the need for multiple admins, you can create a custom permission set in Salesforce to delegate Account Engagement tasks to a marketing admin. This custom permission set grants access to all the nodes in Marketing Setup without granting full access to Salesforce Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span> in Lightning Experience</td></tr></tbody></table>

Designating a user as an Account Engagement admin in Salesforce grants them access to Marketing Setup only. Access to Marketing Setup requires two specific user permissions:

- View Setup and Configuration
- Manage Marketing Setup Tasks

If you want your Account Engagement admin to set up the enhanced email experience, assign them two more permissions:

- Manage Profiles and Permission Sets
- Assign Permission Sets

You can create a custom permission set with these permissions and apply it to the user of your choice. Alternatively, you can add these permissions to an existing custom permission set.

Make sure your marketing admin also has the admin role in Account Engagement. This setup gives one person all the access they need to set up Account Engagement.

#### See Also

- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)