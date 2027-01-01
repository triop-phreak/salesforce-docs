---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 404e3c96ee15b09715f0604ecff626cce16535ade99945bae6e5e814914425a2
title: Sync Secure Data Classification with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_sync_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_sync_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66e2db2bf7791f7c75756ae1f9ce3976cbc602b4c23755b1c1deb50e309e2725
description: Set up Secure to sync field-level meta data such as sensitivity, compliance and other data points to and from Salesforce.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Sync Secure Data Classification with Salesforce

Set up Secure to sync field-level meta data such as sensitivity, compliance and other data points to and from Salesforce.

Secure allows all fields in an org to be classified, however, there may be discrepancies due to Salesforce limitations on some fields. The following attributes can be synced:

- Data Sensitivity Level
- Compliance Categorization
- Data Owner
- Usage

1. On the Settings tab, enable "Sync Classification Levels", and click Apply Changes.
2. On the Data Classification tab, click Sync Classifications with Salesforce.
    
    With a first-time sync, use the "From Salesforce" option to ensure none of the previous work done in Object Manager is lost. When using Secure, keep Salesforce updated with any recent changes by using the "To Salesforce" option. Select an option and click Next.
    
    A summary of changes is displayed.
3. If you are uncertain about making these changes, a detailed .csv file can be downloaded to review each field. Click Confirm to continue.
    
    A batch job is queued to sync all classifications between Secure and Salesforce.
4. Click OK to exit the window.