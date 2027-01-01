---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94850a2fc3a95497cca46e9060c42460e0497b68f6b8270835e1ad8d8ed068d3
title: Let Agentforce Service Agent Take Actions with User Context in Enhanced Web Chat v2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_agentforce_ecv2_credential_based_user_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_ecv2_credential_based_user_verification.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46de4a66f7029a89947298534151b8e8e7ecb750cfc2cea6a201b628055863fe
description: With credential-based user verification, Agentforce AI agents in Enhanced Web Chat v2 sessions can now take actions in the context of the user, such as looking up orders or canceling them. This feature was previously only available for Enhanced Web Chat v1.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Let Agentforce Service Agent Take Actions with User Context in Enhanced Web Chat v2

With credential-based user verification, Agentforce AI agents in Enhanced Web Chat v2 sessions can now take actions in the context of the user, such as looking up orders or canceling them. This feature was previously only available for Enhanced Web Chat v1.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions.

**When:** This change is available starting the week of April 13, 2026.

**How:** The setup involves two parts. First, in Messaging Settings, select the **Add User Verification** checkbox for your messaging channel. Second, in the Experience Builder, highlight the Embedded Messaging component and select **Add credential-based user verification** in the property editor, then publish your changes.

#### See Also

- [_Salesforce Help_: Compare Enhanced Chat v1 to Enhanced Chat v2](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_feature_comparison.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Credential-Based User Verification](https://help.salesforce.com/s/articleView?language=en_US&id=service.miaw_credential_user_verification_setup.htm&type=5)