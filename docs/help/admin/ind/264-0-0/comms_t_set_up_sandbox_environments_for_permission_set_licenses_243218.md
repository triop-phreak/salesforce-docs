---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2191e882e42279551e5c7e8c5dc941871aa0f88eeb9a6e83c7a5282b3ee1919
title: "Earlier Releases: Set Up Sandbox Environments for Permission Set Licenses"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_sandbox_environments_for_permission_set_licenses_243218.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_sandbox_environments_for_permission_set_licenses_243218.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6484eb143050b1e5682774719c0af46ee5e1b0d81e6a2411597bb2cfc376c018
description: To use sandbox environments to test permission set licenses in Winter '23 and earlier releases, configure your environment by creating a custom setting and running a command.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Earlier Releases: Set Up Sandbox Environments for Permission Set Licenses

To use sandbox environments to test permission set licenses in Winter '23 and earlier releases, configure your environment by creating a custom setting and running a command.

Set up sandbox environments to test permission set licenses.

1. Create a PSLOnlyLicenseCheckInSandboxEnabled custom setting to true.
    1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
    2. Click **Custom Settings**.
    3. Click **Manage** next to **General Settings**.
    4. Click **New**.
    5. For **Name**, enter PSLOnlyLicenseCheckInSandboxEnabled.
    6. For **Value**, enter true.
    7. Click **Save**.
2. From the developer console, run the following command with the namespace of the managed package:
    
    ```
    namespace.VlocityFeatureService.SetFeatureValue('IsSandboxOrg', true)
    ```
    
    **Namespace Example for the Communications, Media, and Energy Package**
    
    `vlocity_cmt.VlocityFeatureService.SetFeatureValue('IsSandboxOrg', true)`

Your sandbox environment now ignores managed package licenses assigned to your users and instead checks only for permission set licenses.