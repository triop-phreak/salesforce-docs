---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a93d4317bf32f091862bf34cb1a4835626fc03d7c143f6ca991ed1194ac2d273
title: Permission Set Group FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_set_groups_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d2543726b5240e204c61810c8721ead37016041e8646221cd56dd8909a3b87
description: Get answers to common questions about permission set groups.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Set Group FAQs

Get answers to common questions about permission set groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

## When Do I Use a Permission Set Group Instead of a Permission Set?

Use a permission set group to bundle permission sets based on logical user groups and the tasks users perform.

For example, you can group three permission sets together for users in a sales org: Sales Cloud Einstein, Survey Creator, and a permission set based on the Standard User profile. Assign the single group to your users instead of the three different permission sets.

Partners can organize permissions into groups and include them in managed packages. Upgrade the package with updated permissions when needed. Partners can still allow subscriber administrators to extend the groups without creating more permission sets.

## Can I Assign a User to a Permission Set Group That Has Permissions from a Permission Set License?

Yes. Let's say you have a group that contains the Sales Cloud Einstein and the Survey Creator permission sets. Ensure that the users assigned to the group are also assigned the associated permission set licenses.

If you try to assign a group to a user who doesn’t have a license needed for the permissions in the group, you receive an assignment error.

## Can I Include a Session-Based Permission Set in a Permission Set Group?

Yes. However, because the assigned permission set group users receive the permissions in the session-based permission set, the users don’t need a session to activate the permissions.

You can continue to assign the session-based permission set to users outside of the group. These users still require session activation.