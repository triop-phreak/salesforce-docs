---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc0533376e0b49fded2c99284625c251866bc9cafbb13146f4ac5f06bc470639
title: Scan Data 360 for Sensitive Data with Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_dd_data360.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_dd_data360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b6e17aad48068760c3fecd1960e9423ed2a4a89bef82d0da24f00098913439a
description: Protect sensitive information across your data platform with Data Detect scanning for Data 360. Data Detect helps you identify sensitive data in large batches across Data Lake Objects (DLOs), automatically targeting all text fields when you select a DLO. A single scan policy supports up to 100 DLOs across multiple data spaces, giving you a consolidated view of sensitive data exposure. Data Detect usage with Data 360 consumes credits in the Data Queries usage type. You can resume Data 360 scans after they've stopped.
products:
  - Cross Cloud
release: "264"
---
# Scan Data 360 for Sensitive Data with Data Detect

Protect sensitive information across your data platform with Data Detect scanning for Data 360. Data Detect helps you identify sensitive data in large batches across Data Lake Objects (DLOs), automatically targeting all text fields when you select a DLO. A single scan policy supports up to 100 DLOs across multiple data spaces, giving you a consolidated view of sensitive data exposure. Data Detect usage with Data 360 consumes credits in the Data Queries usage type. You can resume Data 360 scans after they've stopped.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. This feature requires the Salesforce Shield add-on subscription or the Data Detect add-on license, and Data 360 licenses (Data Cloud Provisioning, Data Spaces, Storage Beyond Allocation).

**How:** With Data 360 provisioned and DLOs populated with records, create a scan policy in Data Detect and select the DLOs you want to scan. Data Detect scans all text fields in each selected DLO and displays aggregate results.