---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1771755dc23df567b01c7bd0b078f782dde9eb02dc2fb1c92cbeecfbb9ba42dd
title: Set Up Sandbox Environments for Permission Set Licenses for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_sandbox_environments_for_psls_for_vlocity_insurance_590551.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_sandbox_environments_for_psls_for_vlocity_insurance_590551.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0456442a5b58c465ccf1bce0ba3c7ed6a6c011b4d651db650c3d1c96657454a0
description: To use sandbox environments to test permission set licenses, configure your environment by creating a custom setting and running a command.
products:
  - Insurance
release: "264"
---
# Set Up Sandbox Environments for Permission Set Licenses for Insurance

To use sandbox environments to test permission set licenses, configure your environment by creating a custom setting and running a command.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_warning.png)

Warning Run these steps only if you want to test permission set licenses in a sandbox environment.

Create a PSLOnlyLicenseCheckInSandboxEnabled custom setting with the value as true.

1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Click **Manage** next to **General Settings**.
4. Click **New**.
5. For **Name**, enter PSLOnlyLicenseCheckInSandboxEnabled.
6. For **Value**, enter true.
7. Click **Save**.