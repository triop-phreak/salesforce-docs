---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ddf45164f9436266c1150b409b0e3296753989565bc33ce9b65bbee053925a1
title: Add notifications.force.com to Inbound Email Filter Allowlists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_email_filters_allow_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_email_filters_allow_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53f2b40e0ebc4ea047ff90a77f675b5443c3f5d6fe0074b945d9e12a98916219
description: If you filter inbound email by domain, update those filters to allow email from *.notifications.force.com. In early 2027, Salesforce sends system-generated email, such as password resets, from notifications.force.com instead of salesforce.com. There's no change to system-generated email sent via domains other than salesforce.com.
products:
  - Cross Cloud
release: "264"
---
# Add notifications.force.com to Inbound Email Filter Allowlists

If you filter inbound email by domain, update those filters to allow email from \*.notifications.force.com. In early 2027, Salesforce sends system-generated email, such as password resets, from notifications.force.com instead of salesforce.com. There's no change to system-generated email sent via domains other than salesforce.com.

**Where:** This update applies to Lightning Experience, Salesforce Classic, and Salesforce mobile app in all editions.

**When:** Salesforce switches system-generated email to the notifications.force.com domain in existing sandboxes on January 21, 2027. In sandboxes created on or after January 21, 2027, and in non-sandbox orgs created on or after February 20, 2027, system-generated email uses the notifications.force.com domain. For existing non-sandbox orgs, Salesforce switches system-generated email to the notifications.force.com domain on a staggered basis from March 22, 2027, through April 21, 2027. In all orgs, after the change takes effect under this schedule, you can't revert to sending system-generated email with the salesforce.com domain.

In Spring '27, Salesforce introduces a release update to help you test this change.

**Why:** The dedicated domain for system-generated email helps protect your users from domain spoofing and phishing attempts that impersonate legitimate Salesforce notifications. System-generated email includes password resets, welcome emails, and other notifications from the Salesforce Platform.

When this change takes effect, for system-generated email, the visible From header uses the notifications.force.com domain. For example, noreply@notifications.force.com. The Envelope-From address uses `OrgId.notifications.force.com`, where OrgId is your org’s 18-digit ID. The Envelope-From address is hidden from the regular inbox view and tells mail servers where to send bounce-back error messages.

If you filter inbound email and your filters block the notifications.force.com domain when this change applies to your org, then your users stop receiving system-generated Salesforce email. If you don't filter inbound email by domain, the only effect is that your users receive system-generated email from `notifications.force.com` instead of `salesforce.com`.

**How:** Ask your IT, network, or email administration team whether inbound email filters, allowlists, or security gateways restrict email by domain. If you filter email by domain, update the filters to allow the `notifications.force.com` domain. Or, to help make sure that system-generated email comes from an org that belongs to you, update your filters to allow your org-specific Envelope-From domains.

#### See Also

- [_Salesforce Help_: Update Email Filters for System-Generated Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_notification_domains.htm&type=5&language=en_US)