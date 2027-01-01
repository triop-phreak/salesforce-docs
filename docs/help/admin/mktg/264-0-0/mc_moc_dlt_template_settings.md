---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0213061c9a977521e3ce9e9053ff0ed417be1afb4dfa0b6d887d12c2d122527
title: DLT Template Settings for SMS Messages in India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_dlt_template_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_dlt_template_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c98b466f04eba76e4014b1c255ffdb658d484dd11cea9ada84ae7a3e11525f0d
description: In MobileConnect, use Digital Ledger Technology (DLT) templates to ensure that you comply with the Telecoms Regulatory Authority of India (TRAI) regulations. DLT templates reduce spam messages and streamline the campaign process. You can use DLT template only for sending messages in India.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# DLT Template Settings for SMS Messages in India

In MobileConnect, use Digital Ledger Technology (DLT) templates to ensure that you comply with the Telecoms Regulatory Authority of India (TRAI) regulations. DLT templates reduce spam messages and streamline the campaign process. You can use DLT template only for sending messages in India.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)

Important This feature is enabled by default for India sender codes on existing business units (MIDs). To prevent SMS failures, update your recurring journeys and automations with DLT-approved templates. Disable this feature to send international messages.

You can download the DLT templates from the DLT portal. For more information, see [MobileConnect Guide for Sending SMS Messages to India](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_india.htm&language=en_US).

The CSV file must include these columns:

- Template ID (up to 30 numeric characters)
- Template Name (maximum 60 characters)
- Type
    - Transactional
    - Service Implicit
    - Service Explicit
    - Promotional
- Header (Approved Sender ID) (6 characters or 6 digits)
- Template Message
- Approval Status
- Status: Active or Inactive

- **[Set Up DLT Template Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_upload_dlt_template.htm&release=264.0.0&type=5)**  
    To use a DLT template for SMS messaging, upload the template to MobileConnect in CSV format and provide the Principal Entity ID (PEID). The PEID is a unique identifier that the Distributed Ledger Technology (DLT) provides when the principal entity is registered.