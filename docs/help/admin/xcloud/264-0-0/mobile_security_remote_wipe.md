---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c5901c4c48ffb9b59e56ddf01916ffce846363436206e26b22868728a7d088
title: Remote Wipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_remote_wipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_remote_wipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2f1cd85587561aec20515a3addb09356b6f68203f9919c89392a86460c22977
description: An org admin can restrict access to minimize the risk of information loss when a mobile device is compromised.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Remote Wipe

An org admin can restrict access to minimize the risk of information loss when a mobile device is compromised.

To minimize the risk of information loss when a mobile device is compromised, an org admin can:

- Disable a user completely (for example, termination of an employee) to remove access and wipe the data from the apps.
- View the Connected Apps OAuth Usage report in the administration console to revoke the OAuth refresh token and associated access tokens. This wipes the app, which forces the user to reauthenticate (e.g. employee loses a phone).