---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e71ba03d89a8c70baac7ddebe6a76fe8613239da853454cc13c108a25c026aa8
title: Generate a Certificate Fingerprint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_certificate_fingerprint_script.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_certificate_fingerprint_script.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1394f4d4f57e542cc86cdeb3aa3a3b105653f3e546fe3772668ca94179e506b9
description: Use this script to fetch a certificate’s fingerprint.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Generate a Certificate Fingerprint

Use this script to fetch a certificate’s fingerprint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

Each certificate generated for customer-supplied keys has a unique identifier called a _fingerprint_. Use this openssl command to fetch a certificate’s fingerprint.

```bash
openssl x509 -in CERT.pem -noout -sha256 -fingerprint
```

After you generate the fingerprint, make sure that the certificate you wrap your customer-supplied key with matches the certificate you downloaded from Salesforce.