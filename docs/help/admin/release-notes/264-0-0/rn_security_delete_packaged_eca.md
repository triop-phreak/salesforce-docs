---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c909cd28fbb31e89db120c9116bc92f0b69a3493a5ff3e9ab48166052e27696
title: Delete a Migrated, Packaged External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_delete_packaged_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_delete_packaged_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 464b0208224d78dd00d5e304e1cc45239a7e85c912f44e0f9feb0bcab0c00ad6
description: Delete a migrated external client app even if its distribution state is Packaged. After you delete the app, the connected app that it was migrated from becomes active again. To protect your subscribers' integrations, confirm that the app isn't part of a released package before you delete it.
products:
  - Cross Cloud
release: "264"
---
# Delete a Migrated, Packaged External Client App

Delete a migrated external client app even if its distribution state is Packaged. After you delete the app, the connected app that it was migrated from becomes active again. To protect your subscribers' integrations, confirm that the app isn't part of a released package before you delete it.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available starting the week of October 26, 2026.

**How:** From Setup, in the Quick Find box, enter External Client App Settings, and then select **Settings** under External Client Apps. Turn on Allow deletion of migrated packaged external client apps, and then delete the app. In the confirmation window, select I confirm this external client app isn't part of a released package.

#### See Also

- [_Salesforce Help_: Delete an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.delete_an_external_client_app.htm&language=en_US)