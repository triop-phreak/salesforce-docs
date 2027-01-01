---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 903e72d72bea9be21942a69c1131f8363f80562915b8d431b737b18a95acc504
title: Give Users Access to the Group Member Name Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_group_member_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_group_member_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0bfe6ee6c3bc057279c8b84790403eea5beefcc372bb956eeabbc9890ad806b
description: The Member Name field on the Loyalty Program Group Member Relationship record stores the contact or account name of a group member. By default, field-level security for this field is off. To let your users view the member name on group member records, update the field-level security on a profile.
products:
  - Loyalty Management
release: "264"
---
# Give Users Access to the Group Member Name Field

The Member Name field on the Loyalty Program Group Member Relationship record stores the contact or account name of a group member. By default, field-level security for this field is off. To let your users view the member name on group member records, update the field-level security on a profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

The Member Name field is read-only. It automatically populates based on the member type:

 
| Group Member Type | Value of Member Name Field |
| --- | --- |
| Individual | First name and last name of the Contact record associated with the member's Loyalty Program Member record. |
| Corporate | Name of the Account record associated with the member's Loyalty Program Member record. |

Update the field-level security for the Member Name field on the profiles that need access. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).

After a profile has access to view the Member Name field, users assigned to the profile can view the field on:

- Loyalty Program Group Member Relationship records
- Group Members related list of Group type Loyalty Program Member records