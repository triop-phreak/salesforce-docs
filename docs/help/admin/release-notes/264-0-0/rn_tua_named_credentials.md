---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c167f66bd8302e4778a316f932046bc840bbf0e1741bc4153e055fb63bf71a67
title: Manage External Systems Centrally with Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148fd72c24067858616a2761c6cec2b3a41d096a4f24db666876c627c21cced2
description: Store an external endpoint URL and authentication details one time as a named credential, then reuse it across multiple connections instead of hard coding them in each connector. Centralizing credential management improves security and simplifies governance because you update and review authentication details in one place. Named credentials support many connectors, including Airtable, HubSpot, Jira, Jira Service Desk, Monday, Pipedrive, ServiceNow, Shopify, SurveyMonkey, and WordPress.
products:
  - Cross Cloud
release: "264"
---
# Manage External Systems Centrally with Named Credentials

Store an external endpoint URL and authentication details one time as a named credential, then reuse it across multiple connections instead of hard coding them in each connector. Centralizing credential management improves security and simplifies governance because you update and review authentication details in one place. Named credentials support many connectors, including Airtable, HubSpot, Jira, Jira Service Desk, Monday, Pipedrive, ServiceNow, Shopify, SurveyMonkey, and WordPress.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Salesforce Setup, create a [named credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US) for your external system. Then, when you set up an external connection in Tableau Next, select **Named Credential** as the **Authentication Method** and then choose your configured credential.

![Named Credential Usage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_named_credential_external_connection.png)

#### See Also

- [Salesforce Help: Create a Named Credential for Tableau Next External Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_named_credentials.htm&language=en_US)