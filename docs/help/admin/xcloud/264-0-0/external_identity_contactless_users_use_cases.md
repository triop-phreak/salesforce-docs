---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 377a42820b73c2487974eb7ead9f0b112125fdf30bd9979cfd7d28ead7004d9e
title: Manage Sites with Contactless Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_contactless_users_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_contactless_users_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425cf64596308b6842fb8c703be433d9dc667d86ccd46592bc76a3a30972aa7d
description: The contactless users feature provides flexibility and efficiency in managing your customer and partner user data. You can maintain a lightweight directory of these types of user records to preserve community licenses. And if these users need access to your site’s features and licenses, you can upgrade them to licensed users.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Manage Sites with Contactless Users

The contactless users feature provides flexibility and efficiency in managing your customer and partner user data. You can maintain a lightweight directory of these types of user records to preserve community licenses. And if these users need access to your site’s features and licenses, you can upgrade them to licensed users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Contactless users can help you with these use cases.

## Maintain Lightweight User Directories

If your site implementation doesn’t require contact information for customers or partners, you can reduce the overhead of managing these users by going contactless. With contactless users, you don’t have to worry about keeping user and contact records in sync. For example, if you maintain a user directory only for identity and authentication purposes, contact information isn’t required.

## Manage Access to Your Site

You can also use contactless users as a way to manage access to your site by upgrading or downgrading them depending on your site’s needs. By starting users as contactless and upgrading them later, you can expand your customer base while preserving your community licenses. For example, you want to invite new customers to your site by letting them self-register. But you have a limited number of community licenses that you want to save for qualified users. So you configure your site to create contactless users during self-registration. Then when you determine they’re qualified, you upgrade them to a community license so they can benefit from the added features. Similarly, when users with community licenses become inactive or unqualified, you can downgrade them to contactless users.

- **[Create Lightweight Contactless Users](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_manage_create_contactless_users.htm&release=264.0.0&type=5)**  
    Reduce the overhead of managing customers and partners by creating users without contact information. You can add contacts later if you decide that you want them—like when you upgrade to a more full-featured Identity license.
- **[Upgrade a Contactless User to a Community License](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_manage_upgrade_contactless_users.htm&release=264.0.0&type=5)**  
    Upgrade users with an External Identity license to a community license to give them more access to your site. To upgrade a user, you must first assign the user a contact.
- **[Downgrade Users with Community Licenses to Contactless Users](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_manage_downgrade_contactless_users.htm&release=264.0.0&type=5)**  
    You can convert users with community licenses to contactless users. By converting users, you can expand your Experience Cloud site’s reach without adding to the cost. For example, you can downgrade inactive or unqualified users and then upgrade them to full-featured site users later on. You can downgrade users from Setup and through the API.