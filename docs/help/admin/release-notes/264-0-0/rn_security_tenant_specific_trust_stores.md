---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7373d69cdfc44b571f7fff65b2ce68b86079eb1a42e7f1cd6dff13399de4998
title: Manage Your Security Posture with Tenant-Specific Trust Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_tenant_specific_trust_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_tenant_specific_trust_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddf07096334d7fae840610068dfc1403c345c792d113846f6041005d2a7575fb
description: Safely manage your own root certificates instead of relying on a shared global trust store. This update gives you control over your org's security posture to help meet evolving industry standards. Use the Certificate Trust Store to maintain a repository of root certificates for validating outbound TLS connections (i.e., not inbound mTLS). List, upload, download, and delete root certificates directly from a centralized setup page. Add up to 50 non-expired certificates for your org. Alert admins of certificate expiration via email 60, 30, and 10 days before any certificate expires. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.
products:
  - Cross Cloud
release: "264"
---
# Manage Your Security Posture with Tenant-Specific Trust Stores

Safely manage your own root certificates instead of relying on a shared global trust store. This update gives you control over your org's security posture to help meet evolving industry standards. Use the Certificate Trust Store to maintain a repository of root certificates for validating outbound TLS connections (i.e., not inbound mTLS). List, upload, download, and delete root certificates directly from a centralized setup page. Add up to 50 non-expired certificates for your org. Alert admins of certificate expiration via email 60, 30, and 10 days before any certificate expires. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** Users need the Manage Certificates user permission to upload and manage root certificates.

**How:** From Setup, use the Quick Find box to find and select **Certificate Trust Store**. 1) View certificate metadata. 2) Filter the list by active certificates or those nearing expiration. 3) View highlighted important conditions such as certificates nearing expiration and inactive certificates.

![Trust store 1, 2, 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/trust-store-1.png)

4) Upload your own trusted certificates in PEM (Privacy Enhanced Mail) or DER (Distinguished Encoding Rules) formats. 5) Download or delete certificates as needed.

Modifications automatically log to the Setup Audit Trail.

![Trust store 4 and 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/trust-store-2.png)

#### See Also

- [_Salesforce Help:_ Manage Your Certificate Trust Store](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_manage.htm&type=5&language=en_US)