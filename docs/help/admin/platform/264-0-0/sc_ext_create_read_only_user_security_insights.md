---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 200e289d889489947d4fabf797e707accd5af210112143af4dcb4dbe10819a47
title: Create a Read-Only User for Security Insights in Secure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_create_read_only_user_security_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_create_read_only_user_security_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1ceaed4c99f43d1c0fc468ced05592f92ef604af1a2a8890321892ddd91159c
description: Retain a secure Salesforce environment and reduce the risk of unwanted changes to security settings by designating users as read-only. Give stakeholders access to security insights and permission to download lens-related data, without the ability to run jobs, configure risk ratings, or update scoring policies.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Read-Only User for Security Insights in Secure

Retain a secure Salesforce environment and reduce the risk of unwanted changes to security settings by designating users as read-only. Give stakeholders access to security insights and permission to download lens-related data, without the ability to run jobs, configure risk ratings, or update scoring policies.

Admins can create a read-only user by assigning the "Own Secure Security Insights Read Only" permission set. These users should be created using the default Standard or Read-Only equivalent Salesforce users profiles to avoid any unnecessary risk. Audit, Compliance, and InfoSec users typically do not require full access to perform their duties.

1. Create a user in Salesforce.
2. Assign the "Own Secure Security Insights Read Only" permission set to the new user.
3. Navigate to the App Manager in Setup for Own Secure and ensure that it is assigned to the profile assigned to the user.
4. Sign in as the user and navigate to Secure.
5. Security Insights should be the only available tab. Select Security Insights.
    
    A banner is displayed for read-only users.

If a user is not properly configured, they may encounter a User Access Issue modal. For read-only users, this occurs when the "SI Admin" permission has been assigned. To resolve this access issue, remove the "SI Admin" permission.