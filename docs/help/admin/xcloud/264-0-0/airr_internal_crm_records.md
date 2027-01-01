---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9fccb08aa8d4d9289da6eab2ca3841cbf601fd49c35259508d1082c9cece99f
title: Internal CRM Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_internal_crm_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_internal_crm_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca3e2b795bf75df809f092d1638aacfdc1967265f81282ffdf5349e34cf83661
description: AI Relationship Research searches the Accounts and Contacts in your Salesforce org to identify and analyze potential relationships from the people and organizations already in your org.
products:
  - Cross Cloud
release: "264"
---
# Internal CRM Records

AI Relationship Research searches the Accounts and Contacts in your Salesforce org to identify and analyze potential relationships from the people and organizations already in your org.

CRM-sourced relationships appear as solid edges in the relationship graph. CRM search can provide information about several relationship types, including:

- Contacts already connected to the research target and their roles.
- Accounts that share a structured relationship with the research target, such as employers, parents, subsidiaries, or partners.
- Web-identified organizations that match existing account records in your CRM.

Access to CRM-sourced relationship nodes is governed by your Salesforce sharing rules, role hierarchy, and field-level security. You see only the CRM-linked entities that your profile and permission sets allow you to view.

Requires: No additional setup. Included in all AI Relationship Research configurations.