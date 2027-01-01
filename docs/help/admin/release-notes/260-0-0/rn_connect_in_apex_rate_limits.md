---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5872bc3be815337f57d85b722eab00c4493eda6cb0eb533cdea0dbaa7a8759ae
title: ConnectApi Rate Limit Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_connect_in_apex_rate_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_rate_limits.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fde72901965ab8b93f6c66c9163cf92c3f94104b576e3de5ea4cdffd5b8db472
description: To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we’re migrating orgs to the per org, per 24-hour Salesforce Platform API rate limit. Orgs created in Summer ’24 and later are already using the Salesforce Platform API rate limit. For migrated and new orgs, only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# ConnectApi Rate Limit Changes

To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we’re migrating orgs to the per org, per 24-hour Salesforce Platform API rate limit. Orgs created in Summer ’24 and later are already using the Salesforce Platform API rate limit. For migrated and new orgs, only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and all versions of the Salesforce mobile app in all editions in all API versions.

**When:** Org migrations to the Salesforce Platform API rate limit continue on a rolling basis. Migrations occur in the background without notification.