---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3543b9a936ab7f08f0e7e4ada2e22c18ab3eed8ff601ec512fa5f26bc1a20f8d
title: ConnectApi Rate Limit Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_connect_in_apex_rate_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_rate_limits.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd051944c91ddd5f8deace7e51ef0051e2b2c546aa1c3430eb596cc0d764d5a
description: To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we migrated orgs to the per org, per 24-hour Salesforce Platform API rate limit. Only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.
products:
  - Cross Cloud
release: "262"
---
# ConnectApi Rate Limit Changes

To avoid potentially restrictive per user, per namespace, per hour ConnectApi rate limits, we migrated orgs to the per org, per 24-hour Salesforce Platform API rate limit. Only method calls that require Chatter are subject to the per user, per namespace, per hour rate limit.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and all versions of the Salesforce mobile app in all editions in all API versions.

**How:** If your org is experiencing ConnectApi rate limit issues, contact Salesforce Customer Support.