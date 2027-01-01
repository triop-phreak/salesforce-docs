---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab03056e3487ee413aef3cdc3bf5f85e1aac92f805c9217fb0091a8cb95ff085
title: Best Practices and Considerations When Working with the Site Guest User Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_guest_user_record_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_record_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 759c909f0f6ff3952a44ebd1fd76278fe5d47985b43923f631d75986eea8428e
description: Keep these best practices and considerations in mind when configuring the site guest user record.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Best Practices and Considerations When Working with the Site Guest User Record

Keep these best practices and considerations in mind when configuring the site guest user record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General Best Practices and Considerations

- Enforce authentication where possible, and lock down access to the site guest user.

## Email Field

- The best practice is for an organization to have a verified [Organization-Wide Email Address](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US), and use that email address in the guest user record. Salesforce blocks any email sent from an unverified email address. The email address on the guest user record might be used in features like custom flows, which can send notifications and reminders to users.

## Record Ownership

- The site guest user must never own records.
- When a guest user creates a record, such as a case via web-to-case or a record created via a flow, the site guest user is the record owner. If the record owner isn’t changed, anyone who has guest access to your Experience Cloud site can see the record. Enable the **Reassign new records created by guest users to the default owner** setting so that guest users are no longer automatically the owner of records they create.
- In some use cases, you might need to give Read access to guest users to newly created records (such as ideas created by guest users in a site). We recommend that you create a guest user sharing rule to grant record access.

## Sharing Settings

The **Secure guest user record access** setting limits visibility and access that guest users have to your org’s data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This setting is enabled by default and can't be disabled. The timelines for the rollout and enforcement of this setting are published in [Guest User Security Policies and Timelines](https://help.salesforce.com/articleView?id=networks_guest_policies_timelines.htm&language=en_US).

When this setting is enabled, guest users:

- Use private org-wide defaults for all objects. This access level can’t be changed.
- Can’t be added to queues or public groups.
- Can’t be given access to records through manual sharing or Apex managed sharing.
- Can be granted Read Only access to records only through guest user sharing rules. Guest user sharing rules are a special type of criteria-based sharing rule and count towards the limit of 50 criteria-based sharing rules per object.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_warning.png)
    
    Warning The guest user sharing rule type grants access to guest users without login credentials. By creating a guest user sharing rule, you're allowing immediate and unlimited access to all records matching the sharing rule's criteria to anyone. To secure your Salesforce data and give your guest users access to what they need, consider all the use cases and implications of creating this type of sharing rule. Implement security controls that you think are appropriate for the sensitivity of your data. Salesforce is not responsible for any exposure of your data to unauthenticated users based on this change from default settings.