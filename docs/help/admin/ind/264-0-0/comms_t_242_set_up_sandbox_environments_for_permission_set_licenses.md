---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0d8707bf05abc407fb9ef9a7762293bd82a9b9009d50656f703b648a54c3326
title: "Spring '23 and Later Releases: Set Up Sandbox Environments for Permission Set Licenses"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_242_set_up_sandbox_environments_for_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_242_set_up_sandbox_environments_for_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eaf93045471ade3ce3762445656ce59b3aed69fdef35a22fa6ce3510a3f4ef5
description: To use sandbox environments to test permission set licenses, enable the permission set license testing feature.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Spring '23 and Later Releases: Set Up Sandbox Environments for Permission Set Licenses

To use sandbox environments to test permission set licenses, enable the permission set license testing feature.

Set up sandbox environments to test permission set licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Before enabling this feature, ensure that you assign the required permission set licenses to your administrators. If they don't have the required permission set licenses, their access to the Vlocity CMT Administration page will be revoked.

1. Log in to your sandbox environment.
2. From the App Launcher, find and select **Vlocity CMT Administration**.
3. Click **Enable Features**.
4. Select **PSL Only Testing in Sandbox**.

Your sandbox environment includes a standard managed package license. Enabling PSL only testing feature, switches CPQ operations to exclusively check PSLs, bypassing the default managed package license. However, platform-level checks still persist.