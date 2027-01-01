---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ad0aa97810c8d4d893907a481267a05ae833c67930d7fe131dd0dea1f333acb
title: Troubleshooting Platform Encryption Analyzer in Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_faq_pea.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_faq_pea.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2df6bf488e58bd82554f8df7118a601722e1a2f4a8ee8fad69f1dff01a5a17eb
description: If you have issues with the Platform Encryption Analyzer in Shield Extension, there are some troubleshooting tips that can sometimes help.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshooting Platform Encryption Analyzer in Shield Extension

If you have issues with the Platform Encryption Analyzer in Shield Extension, there are some troubleshooting tips that can sometimes help.

## A Field Isn't Encrypted When Using the Platform Encryption Analyzer

Check for an email from Salesforce containing a reason for the failure.

From Salesforce Setup, in the Quick Find box, enter Encryption Policy, and then select Encrypt Fields. Check for additional information. If it's a standard field, try to encrypt the field from this page. For custom fields, navigate to the Object Manager and try to encrypt it from the field detail page.

## Analysis Job Catches SOAP Fault Error on readReports in IDO and Client Org

Reports from the Salesforce Communities Management package are private, meaning Secure is currently unable to read them. This is due to a platform limitation and there is currently no permanent solution. This limitation can lead to fields being marked as “All Clear” for encryption when they should be marked “Blocked by Configuration”. This means a field could be encrypted, but there is a risk of breaking reports related to that field. The current workaround for this issue is to create a Batch Configuration, limiting the ReportFilterParserBatch to 1. This forces Secure to read the reports one by one instead of in batches.