---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f6a72cfc6f32080b369b4ede7437629c24196efc5bbe0b11937829a7ec68d7b
title: Sandboxes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/sandboxes.md
canonical_url: https://docs.mulesoft.com/api-community-manager/sandboxes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1395ae1682c0fbe552b31f0f28e6dd1a0aab7fb5a07627594357c67477aeffcd
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Sandboxes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrades are applied automatically to Anypoint API Community Manager versions 2.0 and later.

Upgrades with new features are applied to sandbox environments four weeks before they are applied to
production environments. Upgrades with only bug fixes are applied to sandbox environments two weeks
before they are applied to production environments.

## Sandboxes for Upgrading from Version 1.x

After you install an Anypoint API Community Manager upgrade, it is not possible to undo the
installation and revert to a previous version. Therefore, be sure to create safe sandbox
environments in which you test each upgrade before installing it in your production environment.

### New Sandboxes

To create a new sandbox:

1.  In **Setup**, search for **Sandboxes** using the **Quick Find** box and click **New Sandbox**.

2.  Enter a name and description and create a new developer sandbox.

    After several minutes to a few hours, sandbox creation completes and sends you a notification
    email.

3.  In **Setup**, search for **Sandboxes** using the **Quick Find** box and log in to your new
    sandbox with your administrator password.

    Note that the user name has the sandbox name as a suffix.

To validate your new sandbox:

1.  Open the application launcher.

2.  Open the **API Community Manager** application.

3.  Publish a few APIs.

4.  Open the builder.

5.  Publish your community.

6.  Open your community’s live site.

7.  Validate the site is operational.

After validating your new sandbox, begin the upgrade.

### Upgrade Workflow

To test and install each upgrade:

1.  Keep a long-term staging environment sandbox with either a partial copy or a full copy of the
    data in the production environment.

2.  Create a short-term developer sandbox.

3.  Install the upgrade in the developer sandbox and test it.

4.  Discard the developer sandbox.

5.  Install the upgrade in the staging sandbox and test it.

6.  Install the upgrade in your production environment.

## See Also

- [Upgrade API Community Manager](https://docs.mulesoft.com/api-community-manager/update-acm)

- [Creating Community Sandboxes](https://videos.mulesoft.com/watch/RjG1iwDhtGNMgyLKmUrPDC)
