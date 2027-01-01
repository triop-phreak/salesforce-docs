---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8757d1c2a934bffbc2ca50b18cb283d91acd47e2c851ef77dbbb3da5519bd050
title: Considerations for Sharing and Accessing Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_sharing_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_sharing_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f953c345d8429c55c624d16edf7b3a96f0882e4eb09f3d6ce1e6efa7b1306101
description: Here’s some things to know about sharing and accessing contact records.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Sharing and Accessing Contacts

Here’s some things to know about sharing and accessing contact records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- You can’t restrict access to contacts beyond your organization’s default access levels.
- You need at least read access to the contacts and leads that you invite to an event. You need at least “Add Events” on a resource to invite it to an event.
- A contact that isn’t linked to an account is always private, regardless of your organization’s sharing model. Only the owner of the contact and administrators can view it. Sharing rules and workflow rules don’t apply to private contacts. If your organization uses divisions, private contacts always belong to the global division.
- If a recipient doesn’t have access to the account, you can’t share the contact unless you also have permission to share the account.
- If your organization-wide default for contacts is set to Controlled by Parent, the Contact Access options aren’t available when you share related records such as accounts. Instead, all access to contacts is determined by the user’s access to the contact’s account.
- If your organization-wide default for contacts is Controlled by Parent and your organization-wide default for accounts is Private, you can’t view contacts for accounts that you don’t own, even if you have the View All Records permission on the account object. However, if you own a contact on an account, you can view other contacts on the same account. (Access to a parent account gives you access to the associated child records.)

#### See Also

- [Share Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_sharing.htm&release=264.0.0&type=5 "Share contacts with other users to make it easier to collaborate within your sales team.")