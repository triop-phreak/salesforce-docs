---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54f25123cf2d618c1cab21ae2ba95d117168f7bd8646532ddc5d643e36373e21
title: Protect Your Integrations with Automatic Client Secret Revocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mce_compromised_secrets_revoke.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_compromised_secrets_revoke.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6d26e923fb347263855bde1ca202e132f0942b5736f11a26c7d569e49a5d35
description: If we detect specific security threats related to an API integration in your account, we automatically revoke the client secret for the installed package. For example, if we detect that a public code repository includes a client secret, we revoke the secret, notify admins by email, and show a notification message in Marketing Cloud Engagement. This feature is enabled by default. Admins can’t turn it off.
products:
  - Cross Cloud
release: "264"
---
# Protect Your Integrations with Automatic Client Secret Revocation

If we detect specific security threats related to an API integration in your account, we automatically revoke the client secret for the installed package. For example, if we detect that a public code repository includes a client secret, we revoke the secret, notify admins by email, and show a notification message in Marketing Cloud Engagement. This feature is enabled by default. Admins can’t turn it off.

**Where:** This change applies to Marketing Cloud Engagement editions.