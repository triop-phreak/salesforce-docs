---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d16d0b6a8f2994d638eb010aabbae661f58612c7a2183318ae77df265a7531d1
title: Security Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_health_check_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_check_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dba8bad90bdbc2c7260af1ba41025566d0ea3a677a3782c21d87962e01b393f
description: Security Health Check helps you identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard or a custom standard you create.
products:
  - Cross Cloud
release: "264"
---
# Security Health Check

Security Health Check helps you identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard or a custom standard you create.

- **[Identify Authentication Risks Using New and Recategorized Signals in Security Health Check](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_review_new_changed_auth_signals.htm&release=264.0.0&type=5)**  
    Security Health Check adds four new Security Setting signals that flag potential risks in your org's authentication setup, including a signal for the high-risk setting Require MFA for all direct UI logins. Based on customer feedback, the Number of trusted IP ranges signal is recategorized, moving from High-Risk Security Settings to Informational Security Settings to align it better with the current threat model. Your org’s Health Check score may change as these signals are evaluated by Security Health Check based on the Security Health Check baseline you use.