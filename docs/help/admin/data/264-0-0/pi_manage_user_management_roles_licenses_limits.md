---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 384d9f629ea381a84c730f8b573dee6b5cac37079225128ebe5f45f00f9efc3e
title: Understand License Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832914b39a4cff9bb1c6bb9407a87e227ab4d00da34187874d01b7ff489c4864
description: A license is a template that defines the permissions available for a role. Every user is mapped to a license, and each role is associated with a license template. Monitor your license limits to ensure that users can log in and access the features they need.
products:
  - Data 360
release: "264"
---
# Understand License Limits

A license is a template that defines the permissions available for a role. Every user is mapped to a license, and each role is associated with a license template. Monitor your license limits to ensure that users can log in and access the features they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

## License Limit Tracking

License usage displays these Assigned/Max counts.

- Assigned: Number of users using the license
- Max: Total licenses available in your org

If you assign a new user to a role that has reached its license limit, Salesforce creates the user account but doesn't assign the role. Because the role isn't assigned, the user can't log in. To permit the user to log in, reassign them to a role whose limit hasn't been reached.

## License Reports

To track usage, you can download a license report. The report downloads as an .xlsx file and includes these details.

- Creation date
- Active and inactive users
- Names of users with the license
- Names of groups with the license

## Apromore Licenses

When you use Apromore in Salesforce, licensing uses the standard Salesforce model.

- Every role, or permission set, consumes a Permission Set License (PSL). Each permission set that you create draws from your PSL pool.
- Because a user can hold multiple roles, monitor usage and consolidate roles where possible to avoid exhausting PSLs.
- The 1,000 roles per user ceiling is a separate Salesforce limit, not a license capacity limit. Salesforce shows an error if an assignment exceeds this limit.