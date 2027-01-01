---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e445c2ef818727dec3817bf1dc36a587996ff5c79ab64cf7d538d9ef727cb7b
title: Setting the Session Timeout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_session_timeout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_session_timeout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbb65626163591ab8b79f71a98eb2da7ce8114859197c6a785d7306e0879d861
description: The session timeout setting sets the interval of inactivity before a user is automatically signed out of the Own Data Platform.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Setting the Session Timeout

The session timeout setting sets the interval of inactivity before a user is automatically signed out of the Own Data Platform.

## Impact of Session Timeout Changes

## Session Timeout Setting

The session timeout setting is only accessible to Master Admin and Admin users, and not visible to non-admin users. For Admin users, it is read-only, while the Master Admin users can make changes.

Changes to the session timeout affect all the regions in the account. Therefore, any Master Admin can make changes, no matter what region they are the Master Admin of. We recommend having a single Master Admin user across all regions in the account.

## Absolute Timeout

The Own Data Platform has an absolute timeout of 2 hours, regardless of this setting.

## Changing the Session Timeout

To change the session timeout, click the Security icon to open the security page. Select a time interval option fi the Session timeout drop-down.

The updated setting will be enforced on the next login.