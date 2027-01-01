---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64c9b97984354f3d01c48262904f7b4ae118c6502e694d914f2955693cca9660
title: Scan Encrypted Fields for Sensitive Data in Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_scan_encrypted.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_scan_encrypted.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b69cb5c663e668bbdbad6b28bdc753150a10992c1c1c6746a29bfdfe833ab8c
description: Now, you can broaden your data privacy reach by scanning encrypted text-based fields. Data Detect supports scanning for Text, Long Text Area, Rich Text Area, Text Area fields, and text (encrypted) with Field Level Encryption or Classic Encryption. Scanning encrypted fields does take longer. If you include encrypted fields in your scan, your total scan time can increase by approximately one and a half times.
products:
  - Cross Cloud
release: "262"
---
# Scan Encrypted Fields for Sensitive Data in Data Detect

Now, you can broaden your data privacy reach by scanning encrypted text-based fields. Data Detect supports scanning for Text, Long Text Area, Rich Text Area, Text Area fields, and text (encrypted) with Field Level Encryption or Classic Encryption. Scanning encrypted fields does take longer. If you include encrypted fields in your scan, your total scan time can increase by approximately one and a half times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

**Where:** This change applies to Lightning Experience (not available in all orgs) in Enterprise, Unlimited, and Developer editions with the Salesforce Shield or Data Detect Licenses.

**Who:** To view results from scans that include fields with Classic encryption, you need the **View Encrypted Data** permission.