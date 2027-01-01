---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57136af50d0fe8af251aa6e1a73a32fa7eb4d9987ee2a6583d6e878a28563137
title: Deploy One Packaged Transform Across Multiple Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_deploy_one_pkg_multi_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_deploy_one_pkg_multi_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70d1aaecf8eb9047d098b6f81906c67c95650a67f3f2a6a10fded02fcdc5fd5b
description: Install a transform packaged in a data kit against the connection you choose and manage each deployed copy independently. When you create the transform, map its inputs and outputs to the exact data lake objects you want. This mapping resolves which connection to use when the same object exists in more than one. Previously, a packaged transform pointed to fixed data lake objects, so supporting an additional connection meant rebuilding the transform by hand.
products:
  - Cross Cloud
release: "264"
---
# Deploy One Packaged Transform Across Multiple Connections

Install a transform packaged in a data kit against the connection you choose and manage each deployed copy independently. When you create the transform, map its inputs and outputs to the exact data lake objects you want. This mapping resolves which connection to use when the same object exists in more than one. Previously, a packaged transform pointed to fixed data lake objects, so supporting an additional connection meant rebuilding the transform by hand.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in October 2026.

**Why:** Get a separately deployed transform, with its own output data lake objects, for each connection you install against. Upgrade or manage each deployed copy independently, without affecting the others. Rely on upsert behavior at install. Reinstalling with the same inputs updates the matching transform, and a different set of inputs creates a separate one.

**How:** From Data Transforms, create a transform from a data kit, and then select the transform you want to deploy. Data 360 opens the New Data Transforms screen, listing every input and output the transform needs. Each input pre-selects the data lake object that matches the data kit's name. Select a different object to resolve which connection to use when the same object exists in more than one.

For outputs, Data 360 pre-selects a DLO if one was already created for the data kit. Otherwise, select an existing object, or create a new DLO output. To save your mappings and continue to the transform editor, click **Apply**.

#### See Also

- [_Salesforce Help_: Connection-Scoped Transform Deployment](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_scoped_transform_deploy.htm&language=en_US)
- [_Salesforce Help_: Map Inputs and Outputs for a Transform Install](https://help.salesforce.com/s/articleView?id=data.c360_a_map_input_output_tranform_install.htm&language=en_US)