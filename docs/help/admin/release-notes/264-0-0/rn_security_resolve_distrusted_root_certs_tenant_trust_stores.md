---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f1b2703d1d7c7b55b67418043fd49b068f667795b95ab71c54259903cd0e71b
title: View and Resolve Distrusted Root Certificates in Tenant Trust Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_resolve_distrusted_root_certs_tenant_trust_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_resolve_distrusted_root_certs_tenant_trust_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67d1153d659e6943d1441bbc74ccf389f1c38a081ff6f4e6458210594d54b39
description: You are now able view and resolve root certificate authorities (CAs) in your trust store that Salesforce no longer trusts. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.
products:
  - Cross Cloud
release: "264"
---
# View and Resolve Distrusted Root Certificates in Tenant Trust Stores

You are now able view and resolve root certificate authorities (CAs) in your trust store that Salesforce no longer trusts. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** Users need the Manage Certificates user permission to upload and manage root certificates.

**How:** From Setup, use the Quick Find box to find and select **Certificate Trust Store**. 1) When you view a trust store that contains invalid certificates, Salesforce updates their status to Distrusted, and displays a warning banner with this message:

`You have one or more distrusted certificates in your trust store. Delete those certificates and replace them with a certificate from a trusted source.`

Follow the instructions to remove the warning banner.

2) If you try to upload a distrusted certificate, Salesforce rejects it and shows an error toast with this message:

`Salesforce doesn't trust this root certificate. Upload a trusted certificate instead.`

Follow the instructions to remove the error toast.