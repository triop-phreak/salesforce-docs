---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ff15b2c99cc55350ba5120a8e3a3d5379f0114841a4eed47660a883f289cc69
title: Data Privacy in Backup & Recover for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_data_privacy_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_data_privacy_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92a0ab0e0bd617df39ce4ac4d3b134d0c5ca297c31e66e8537a662be049c4d6f
description: Data privacy involves the practices and measures taken to protect personal data, which helps you comply with regulations and maintain customer trust. By implementing data privacy measures, you protect personally identifiable information (PII) and mitigate risks associated with data breaches.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Data Privacy in Backup & Recover for Dynamics

Data privacy involves the practices and measures taken to protect personal data, which helps you comply with regulations and maintain customer trust. By implementing data privacy measures, you protect personally identifiable information (PII) and mitigate risks associated with data breaches.

Own is committed to Data Privacy (formerly known as GDPR) compliance and assisting users with Right of Access, Right to Rectify, and Right to Forget data protection requests. As a data processor, seeks to make sure that administrators have the tools needed to facilitate Data Subject Requests within their backups and archives.

Data Privacy capabilities are available for the Microsoft Dynamics 365 environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Only Admins and Master Admins can submit Data Privacy requests.

To handle Data Privacy inquiries from a Data Subject, and to make sure the relevant records are being handled in your backups, use:

- For Right to Rectify, and Right to Forget: Use the Data Privacy tab.
- For Right of Access: Use Find in the main navigation.

## Data Privacy Subject Requests

From the Data Privacy tab, both Right to Rectify and Right to Forget requests are handled. All requests can be canceled within 48 hours of submission.

Data Privacy requests are handled at the table level. Hierarchies and related tables are not supported within the request, and require their own separate Data Privacy requests. For example, when submitting a Data Privacy request for a Person Account, separate Data Privacy requests must be submitted for both the Account and Contact tables.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note A maximum of 30,000 records per service, made through the Own Platform or by API, can be submitted in any 24-hour period. This limit also applies to the amount of records in a bulk request.

## Right of Access

Own provides authorized cloud service administrators with a tool to locate and report which backups contain the data subject and their service region. With the Find capability, users can easily search their entire backup history of data and attachments. This capability allows users to accomplish the following:

- Quickly find and retrieve records and files that were removed or archived.
- Address any legal, compliance, and audit inquiries relating to the backed-up data.
- Allows the admin to Forget or Rectify a record directly from the results page.

## Protect Personal Data in Dynamics with Privacy Requests

Safeguard personal data in Microsoft Dynamics from unauthorized access to comply with regulations such as GDPR. Protecting personally identifiable information (PII) helps you maintain customer trust. Implement data privacy measures to efficiently handle data subject requests and mitigate risks associated with data breaches.

### Request to Forget a Single Record

Own provides authorized administrators with a tool to locate the data subject’s Record ID and submit it for deletion.

Forget Requests in Own only affect records stored in Own, not within the cloud service provider. A forget request must be made in the cloud service provider as well, otherwise the records will still be included in future backups.

1. On the Services page, select the relevant service.
2. In the Data Privacy tab click New Request and select Forget Record.
3. Enter:
    
    - The Table name.
    - The Record ID of the specific record you want to remove.

### Request to Forget Bulk Records

A Forget request for a collection of records identified in a CSV file can be made using the Bulk Forget option.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Bulk Forget requests don't support CSV files encoded with UTF-8. Ensure you save your CSV file with a different encoding.

1. In the Data Privacy tab click New Request and select Bulk Forget.
    
    If the total requests (Forget and Rectify) for the twenty-four-hour period have been met or exceeded, the Forget Record, Rectify Record and Bulk Forget buttons are deactivated.
2. Confirm your CSV file format.
3. Select the CSV file you want to upload.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The header columns names are case-sensitive.

### Request to Rectify a Record

Own provide authorized administrators with a tool to locate the data subject’s Record ID and edit the Data Subject's table (both are needed to submit a request).

1. In the Data Privacy tab click New Request and select Rectify Record.
2. Enter:
    
    - Table
    - Record ID of the specific record you want rectified.
    - Field Name
    - New Value
3. Add a comment if required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note On completion, the action is permanent and can't be undone. Use the Data Privacy tab to cancel the request.