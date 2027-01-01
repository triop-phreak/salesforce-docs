---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c255f14e52d42598b4387c2f576e255b0c499f0321e2c6f5d115f6e9c3aa3c94
title: Established Practices for Managing Root Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_best_practices_for_managing_certs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_best_practices_for_managing_certs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 089db3281a89eb4ffa5d3804493604ebb8d0c32626432826aea5f861b900a0d4
description: Root certificates are the essential trust anchors for your org’s encrypted integrations. Before configuring your Certificate Trust Store, learn how to maintain the integrity of your connections.
products:
  - Security
release: "264"
---
# Established Practices for Managing Root Certificates

Root certificates are the essential trust anchors for your org’s encrypted integrations. Before configuring your Certificate Trust Store, learn how to maintain the integrity of your connections.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

Managing root certificates requires a preemptive and cautious approach. A missing or expired root certificate can lead to widespread connection failures that are sometimes difficult to diagnose. To maintain secure and uninterrupted integrations, follow these established practices for monitoring and updating your Certificate Trust Store.

- Before deleting a root certificate from your trust store, perform a full audit of your active integrations. Deleting a root certificate that’s currently in use immediately breaks all associated integrations.
- Make sure that the right users receive alerts about upcoming certificate expirations. Salesforce sends email alerts 60, 30, and 10 days before a root certificate in your trust store expires. To manage who gets notified, see [Set Expired Certificate Notification Permission](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_set_expired_certificate_notification_permission.htm&release=264.0.0&type=5 "Limit who's notified about expiring certificates by assigning the Receive Certificate Expiration Notifications permission. When you assign this permission to at least one admin, users with the System Administrator profile or the Modify All Data permission receive emails about an expiring certificate only the day before it expires and the day of expiry. Admins with the permission receive emails at 60, 30, and 10 days before a certificate expires. If you don’t assign this permission to anyone, all users with either the System Administrator profile or the Modify All Data system permission continue to receive all certificate expiration emails.").
- Prevent service disruptions by updating root certificates before they expire. When you receive an expiring cert notification via email, plan on uploading a new certificate. After you’ve uploaded a new certificate and tested it with the integration services, it’s safe to delete the old certificate.
- Review your Trust Store periodically, and remove root certificates for services or partners you no longer use. Your org can store up to 50 non-expired certificates.