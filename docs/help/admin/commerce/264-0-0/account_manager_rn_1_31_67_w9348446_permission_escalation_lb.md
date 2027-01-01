---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e8f8f36e751527c99317922ade86b614ca2a8c0907a6205a7e0d00593a0b8c0
title: Secure Your Organization By Removing Shared Users With Escalated Privileges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_67_w9348446_permission_escalation_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_67_w9348446_permission_escalation_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbf4e3381028a1f1ad36205338696316b8b278b2134c92e686ad0ad0e58b4252
description: To prevent privilege escalation, partner accounts in your organization who received administration privileges in another organization are now automatically removed from your organization. Previously, these users would receive admin privileges in your organization. Whenever a partner account receives admin privileges in another organization, any assigned security contacts in your organization receive an email notifying them of the event and whether the user was removed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Secure Your Organization By Removing Shared Users With Escalated Privileges

To prevent privilege escalation, partner accounts in your organization who received administration privileges in another organization are now automatically removed from your organization. Previously, these users would receive admin privileges in your organization. Whenever a partner account receives admin privileges in another organization, any assigned security contacts in your organization receive an email notifying them of the event and whether the user was removed.

**How:** Set up security contacts in your organization to monitor partner account permissions. For more information, see [Select Users for Security Notification Emails](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_maintain_security_contact_email.htm&type=5&language=en_US) .