---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2333ea2a5e3a4e47e3f2d8dff65102daebd1f6de72da7171dbc4f5aa6cf3e4f4
title: "Required: Upgrade the Tableau Next Embedding SDK to v2.0"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_embedding_sdk_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_embedding_sdk_v2.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cb1483ab10651a40196d43c3a012237f7b98a4926a8ed7d486c5511c542b764
description: Version 2.0 of the Tableau Next Embedding SDK includes a back-end upgrade to Lightning Out 2.2.3. You must upgrade to v2.0 to continue embedding Tableau Next content. If you don’t upgrade, existing apps and websites using the Tableau Next Embedding SDK will stop working. Developing and using embedded assets don’t change with this upgrade.
products:
  - Cross Cloud
release: "262"
---
# Required: Upgrade the Tableau Next Embedding SDK to v2.0

Version 2.0 of the Tableau Next Embedding SDK includes a back-end upgrade to Lightning Out 2.2.3. You must upgrade to v2.0 to continue embedding Tableau Next content. If you don’t upgrade, existing apps and websites using the Tableau Next Embedding SDK will stop working. Developing and using embedded assets don’t change with this upgrade.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting July '26.

**Why:** The SDK now depends on `@salesforce/lightning-out@2.2.3`, renamed and upgraded from `@lightning-out/application@2.1.2`.

**How:** Install the Tableau Next Embedding SDK v2.0 using this command:

```
npm install @salesforce/analytics-embedding-sdk --save
```

#### See Also

- [_Tableau Next Embedding SDK v2.0_](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/README.html)