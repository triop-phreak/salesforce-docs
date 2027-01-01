---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d54a1d311386683ac4191f80bcaf9d66a35107f8c8df002cb6f95053a6fdaebf
title: Set Up DLT Template Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_upload_dlt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_upload_dlt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9592499e1657b85cd1978d012f187a53446b250b5bad309e0f7fa6303c08ad
description: To use a DLT template for SMS messaging, upload the template to MobileConnect in CSV format and provide the Principal Entity ID (PEID). The PEID is a unique identifier that the Distributed Ledger Technology (DLT) provides when the principal entity is registered.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up DLT Template Settings

To use a DLT template for SMS messaging, upload the template to MobileConnect in CSV format and provide the Principal Entity ID (PEID). The PEID is a unique identifier that the Distributed Ledger Technology (DLT) provides when the principal entity is registered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Make sure to upload a valid template. An outdated DLT template status may cause errors and message failures.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for MobileConnect.
3. On the DLT Template Settings tile, add or select the PEID from the drop-down.
4. To upload the approved template, click **Upload**.
5. Select the CSV file.
6. Click **Done**.

After you upload the template, use it in the Outbound message field. See [Use DLT Template in an SMS Message](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_use_dlt_template_in_sms.htm&language=en_US).