---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81c3007c3ac2f7e1445cfc8ec964ae5d8ef8e8959223e6d262357c78cbc5ddcf
title: Extend Context Definitions on Sandbox and Production Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_extend_cd_on_sandbox_production_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_extend_cd_on_sandbox_production_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d2496d64bd7ee857d3a4744b166cbc3fb3aceb8180bcdd6cd2db7527d8ae5c
description: If you have separate sandbox and production orgs, we recommend the following steps to be followed to ensure that your extended context definitions are successful.
products:
  - Revenue Cloud
release: "264"
---
# Extend Context Definitions on Sandbox and Production Orgs

If you have separate sandbox and production orgs, we recommend the following steps to be followed to ensure that your extended context definitions are successful.

1. Upgrade your sandbox org to Winter ’27.
2. Ensure that you manually sync your custom extended context definitions. Click **Sync Now** on the Custom Definitions tab of the Context Definition page to complete the sync process.
3. Test all feature functionality as required and make changes to your extended context definitions.
4. Upgrade your production orgs to Winter ’27.
5. Package and deploy your extended context definitions from your sandbox org to your production org.