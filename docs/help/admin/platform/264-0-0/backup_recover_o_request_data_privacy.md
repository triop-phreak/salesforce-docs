---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7313025ff0c94f14d3c309b5c028611185a1cb9d7b8a00a8b76f331001de1c06
title: Protect Personal Data with Privacy Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_request_data_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_request_data_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f28cd026f149db225b49b530823bdd52d25ed16121d3a4f73af51bade64323
description: Safeguard personal data in Salesforce from unauthorized access to comply with regulations such as GDPR. Protecting personally identifiable information (PII) helps you maintain customer trust. Implement data privacy measures to efficiently handle data subject requests and mitigate risks associated with data breaches.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Protect Personal Data with Privacy Requests

Safeguard personal data in Salesforce from unauthorized access to comply with regulations such as GDPR. Protecting personally identifiable information (PII) helps you maintain customer trust. Implement data privacy measures to efficiently handle data subject requests and mitigate risks associated with data breaches.

## Request to Forget a Single Record

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Own scans the field type, field label, and field name to identify it as PII. You can use the PII Compliance Classification Tool to mark custom fields as PII and ensure they are detected as PII.

If the PII Compliance Classification Tool is used to mark a custom field as PII after backups with that field have been created, the Data Privacy mask won’t be retroactively applied to existing backups. Only backups created after the field was marked will mask the field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Forgetting a file record will make that file inaccessible. Examples of files include, Attachments, ContentVersion.

1. On the Services page, select the relevant service.
2. In the Data Privacy tab click New Request and select Forget Record.
3. Enter:
    
    - The name.
    - The Record ID of the specific record you want to remove.

## Request to Forget Bulk Records

A Forget request for a collection of records identified in a CSV file can be made using the Bulk Forget option.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Bulk Forget requests don't support CSV files encoded with UTF-8. Ensure you save your CSV file with a different encoding.

1. In the Data Privacy tab click New Request and select Bulk Forget.
    
    If the total requests (Forget and Rectify) for the twenty-four-hour period have been met or exceeded, the Forget Record, Rectify Record and Bulk Forget buttons are deactivated.
2. Confirm your CSV file format.
3. Select the CSV file you want to upload.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The header columns names are case-sensitive.

## Request to Rectify a Record

Own provide authorized administrators with a tool to locate the data subject’s Record ID and edit the Data Subject's (both are needed to submit a request).

1. In the Data Privacy tab click New Request and select Rectify Record.
2. Enter:
    
    - Record ID of the specific record you want rectified.
    - Field Name
    - New Value
3. Add a comment if required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note On completion, the action is permanent and can't be undone. Please use the Data Privacy tab to cancel the request.