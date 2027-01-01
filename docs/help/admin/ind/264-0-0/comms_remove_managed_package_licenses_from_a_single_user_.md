---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fbb49ef35d0f6a342248acac793d7ad26c96938de911f52c720993a9d3b9897
title: Remove Managed Package Licenses From a Single User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_remove_managed_package_licenses_from_a_single_user_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_remove_managed_package_licenses_from_a_single_user_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c1d9ca20765089f8866deb75fe74210eedf452d6db7b4750c2ebbb8be639cab
description: If you're migrating a user from managed package licenses to permission set licenses, remove managed package licenses from the user.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Remove Managed Package Licenses From a Single User

If you're migrating a user from managed package licenses to permission set licenses, remove managed package licenses from the user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Production orgs that purchase licenses and install managed packages typically receive explicit provisioning, which enables the license management interface. In contrast, internal packages lack this explicit provisioning, causing the "Manage Licenses" section to be omitted in local environments.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Managed Packages section, click **Remove** for Vlocity CMT.