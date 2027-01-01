---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764603e8340f9fd58fb34f14eb6d09582dd9faa07916132cc602d3b04a25e040
title: Data Privacy in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_data_privacy_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_data_privacy_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7164a63cca0b3ec8f904a4346f11199c5ac59b45cfb18ec029a4c2946f50fb3d
description: Data privacy involves the practices and measures taken to protect personal data, which helps you comply with regulations and maintain customer trust. By implementing data privacy measures, you protect personally identifiable information (PII) and mitigate risks associated with data breaches.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Data Privacy in Backup & Recover for Salesforce

Data privacy involves the practices and measures taken to protect personal data, which helps you comply with regulations and maintain customer trust. By implementing data privacy measures, you protect personally identifiable information (PII) and mitigate risks associated with data breaches.

Own is committed to Data Privacy (formerly known as GDPR) compliance and assisting users with Right of Access, Right to Rectify, and Right to Forget data protection requests. As a data processor, seeks to make sure that administrators have the tools needed to facilitate Data Subject Requests within their backups and archives.

Data Privacy capabilities are available for Salesforce Production and Sandbox environments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Only Admins and Master Admins can submit Data Privacy requests.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Data Privacy requests are handled at the object level. Hierarchies and related objects are not supported within the request, and require their own separate Data Privacy requests. For example: If submitting a Data Privacy request for a Person Account, separate Data Privacy Requests must be submitted for both the Account and Contact objects.

To handle Data Privacy inquiries from a Data Subject, and to make sure the relevant records are being handled in your backups, use:

- For Right to Rectify, and Right to Forget: Use the Data Privacy tab.
- For Right of Access: Use Find in the main navigation.

## Data Privacy Subject Requests

From the Data Privacy tab, both Right to Rectify and Right to Forget requests are handled. All requests can be canceled within 48 hours of submission.

Data Privacy requests are handled at the object level. Hierarchies and related objects are not supported within the request, and require their own separate Data Privacy requests. For example, when submitting a Data Privacy request for a Person Account, separate Data Privacy requests must be submitted for both the Account and Contact objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note A maximum of 30,000 records per service, made through the Own Platform or by API, can be submitted in any 24-hour period. This limit also applies to the amount of records in a bulk request.

## Right of Access

Own provides authorized cloud service administrators with a tool to locate and report which backups contain the data subject and their service region. With the Find capability, users can easily search their entire backup history of data and attachments. This capability allows users to accomplish the following:

- Quickly find and retrieve records and files that were removed or archived.
- Address any legal, compliance, and audit inquiries relating to the backed-up data.
- Allows the admin to Forget or Rectify a record directly from the results page.

- **[Protect Personal Data with Privacy Requests](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_request_data_privacy.htm&release=264.0.0&type=5)**  
    Safeguard personal data in Salesforce from unauthorized access to comply with regulations such as GDPR. Protecting personally identifiable information (PII) helps you maintain customer trust. Implement data privacy measures to efficiently handle data subject requests and mitigate risks associated with data breaches.
- **[Handling Data Privacy](https://help.salesforce.com/s/articleView?id=platform.platform_o_handling_data_privacy.htm&release=264.0.0&type=5)**  
    Data Privacy is handled by masking the data. Own doesn’t change or delete records from backups. When you request records from a backup, either directly in the application or via API, the records are masked.