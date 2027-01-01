---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ed9eefd0161f42d6efce6c64f59b5556f6a694c71ef04f1c4f9877a490200dd
title: Report Types Support for User Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_users_srt.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_users_srt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e19dc37a7c1546772aaed680ca45dc659a940d41758d6b3e3637cfee69ddd06c
description: Reports based on standard report types might expose data of users to whom a user doesn’t have access.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Report Types Support for User Sharing

Reports based on standard report types might expose data of users to whom a user doesn’t have access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The following report types might expose data of users to whom a viewing user doesn’t have access.

- Accounts
- Account Owners
- Accounts with Assets
- Accounts with Custom Objects
- Accounts with Partners
- API Usage
- Campaigns with Opportunities
- Custom Object Opportunity with Quotes Report
- Events with Invitees
- Opportunity
- Opportunity Field History
- Opportunity History
- Opportunity Trends
- Opportunities and Connections
- Opportunities with Competitors
- Opportunities with Contact Roles
- Opportunities with Contact Roles and Products
- Opportunities with Custom Objects
- Opportunities with Partners
- Opportunities with Products
- Opportunities with Products and Schedules
- Opportunities with Quotes and Quote Documents
- Opportunities with Quotes and Quote Line Items
- Opportunities with Sales Teams
- Opportunities with Sales Teams and Products
- Split Opportunities
- Split Opportunities with Products
- Split Opportunities with Products and Schedules

By default, these reports are accessible only to users who have the appropriate access. However, you can change the setting such that users without the appropriate access to the relevant users can see those reports.

Additionally, some reports may display a user’s role. When a user can see a record but does not have access to the record owner, the user can see the owner’s role on those reports.

#### See Also

- [Control Standard Report Visibility](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_external_user_srt.htm&release=264.0.0&type=5 "Show or hide standard reports that might expose data of users to whom a user doesn’t have access.")