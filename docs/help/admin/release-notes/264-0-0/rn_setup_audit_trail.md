---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270c2cf9153ca38889c82982f7cf0e3f6bf4945e79c638227a2e223c4079fea5
title: View Setup Audit Trail Permission to Access Setup Audit Trail (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_setup_audit_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_audit_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dce94fc7472e617b13f7439e1dfc588f63297872791d64337aeedd4fb67fff1e
description: Control access to Setup Audit Trail with the dedicated View Setup Audit Trail permission. Admins can provide access without granting the broader View Setup permission, supporting the principle of least privilege. Existing access is preserved automatically. For new users who require Setup Audit Trail access, assign the permission through a profile or permission set.
products:
  - Cross Cloud
release: "264"
---
# View Setup Audit Trail Permission to Access Setup Audit Trail (Release Update)

Control access to Setup Audit Trail with the dedicated View Setup Audit Trail permission. Admins can provide access without granting the broader View Setup permission, supporting the principle of least privilege. Existing access is preserved automatically. For new users who require Setup Audit Trail access, assign the permission through a profile or permission set.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Spring '27. To get the major release upgrade date for your instance, go to Trust Status, search for your instance, and then click the **maintenance** tab.

**How:** Salesforce automatically enables View Setup Audit Trail on every profile and permission set that already has View Setup. For new profiles, permission sets, or users, enable View Setup Audit Trail explicitly. Salesforce admins aren't affected.

#### See Also

- [_Salesforce Help_: Monitor Setup Changes with Setup Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&language=en_US)