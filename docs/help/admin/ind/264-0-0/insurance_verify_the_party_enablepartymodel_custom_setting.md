---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9065b8d46aea7d1e85736a5df55b26973af976ba3b88a152cdc03241e68fa00
title: Verify the Party.EnablePartyModel Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_verify_the_party_enablepartymodel_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_verify_the_party_enablepartymodel_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 008951d67855b777855e25bf2d8d62538b8244a079d0196cca1b5fa0dc20b67c
description: Before you upgrade managed packages, make sure the Party.EnablePartyModel custom setting exists in your org.
products:
  - Insurance
release: "264"
---
# Verify the Party.EnablePartyModel Custom Setting

Before you upgrade managed packages, make sure the Party.EnablePartyModel custom setting exists in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you're installing a managed package for the first time, the Party.EnablePartyModel custom setting must be enabled. But if you're upgrading, it can be enabled or disabled, as long as it exists.

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Click **Trigger Setup**.
4. Next to **Trigger Setup** click **Manage**.
5. If Party.EnablePartyModel appears in the list, you're done. If not, click **New**. The Trigger Setup Edit page opens.
6. In the **Name** field, enter Party.EnablePartyModel.
7. Click **Save**.