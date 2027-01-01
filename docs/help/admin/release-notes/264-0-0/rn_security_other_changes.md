---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702f5994d6b2ed8be24e89d00537a1394f4a09ba717457e9793bd08833a74540
title: Other Security Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_other_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_other_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2843418a7cda17b16e767568fff35cffe0ccd6d362fbaecbf02e1d716e4bd135
description: Add chrome extensions as a trusted URL/URI to secure your Experience Cloud site. Manage your own root certificates instead of relying on a shared global trust store.
products:
  - Cross Cloud
release: "264"
---
# Other Security Changes

Add chrome extensions as a trusted URL/URI to secure your Experience Cloud site. Manage your own root certificates instead of relying on a shared global trust store.

- **[Allow Chrome Extensions as Trusted URLs](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_allow_chrome_extensions.htm&release=264.0.0&type=5)**  
    You can now add Chrome extension URIs as trusted URLs to control which extensions can interact with your Experience Cloud site.
- **[Manage Your Security Posture with Tenant-Specific Trust Stores](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_tenant_specific_trust_stores.htm&release=264.0.0&type=5)**  
    Safely manage your own root certificates instead of relying on a shared global trust store. This update gives you control over your org's security posture to help meet evolving industry standards. Use the Certificate Trust Store to maintain a repository of root certificates for validating outbound TLS connections (i.e., not inbound mTLS). List, upload, download, and delete root certificates directly from a centralized setup page. Add up to 50 non-expired certificates for your org. Alert admins of certificate expiration via email 60, 30, and 10 days before any certificate expires. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.
- **[Improve Page Load Performance on Custom Pages](https://help.salesforce.com/s/articleView?id=release-notes.rn_improve_page_load_performance.htm&release=264.0.0&type=5)**  
    Speed up page loads in Chrome on custom pages that reference external scripts by adding the `defer` attribute to your `script` tags. Custom pages include those in managed packages, such as Apex pages, Visualforce pages, and Lightning container components.
- **[View and Resolve Distrusted Root Certificates in Tenant Trust Stores](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_resolve_distrusted_root_certs_tenant_trust_stores.htm&release=264.0.0&type=5)**  
    You are now able view and resolve root certificate authorities (CAs) in your trust store that Salesforce no longer trusts. The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.