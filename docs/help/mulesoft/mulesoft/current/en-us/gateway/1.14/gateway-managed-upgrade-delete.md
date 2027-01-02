---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0729eb750afeadbfdb923be631e9894334dde4812eb60a5c2f094acb4d64c08a
title: Upgrade or Delete Managed Omni Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/gateway-managed-upgrade-delete.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/gateway-managed-upgrade-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0738e83ce47bee7de2d01a8838b5c8e96a732c9dd4f9dd74cf4b04782fbb1eb6
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Upgrade or Delete Managed Omni Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can upgrade or delete a Managed Omni Gateway using Anypoint Runtime Manager.

Managed Omni Gateways are regularly auto-upgraded, depending on your Gateway release channel (LTS or
Edge). See [Omni Gateway Version Lifecycle](https://docs.mulesoft.com/gateway/1.14/gateway-version-lifecycle) for more information.

You can upgrade a Managed Omni Gateway earlier than the regularly scheduled upgrade or patching
process, between the new release date and the auto-upgrade date. You can choose the time that better
suits the needs of your organization.

## Policy Configuration Upgrade Considerations

Policy configurations that use values the new version no longer supports, such as a minimum TLS
version of 1.1, fail validation, and the upgrade doesn’t apply. The gateway shows a **Not running**
status and an **Out of Sync** state.

Before you upgrade, update any policies that use values the new version doesn’t allow. For example,
set the minimum TLS version to 1.2 or later.

## Early Upgrade Managed Omni Gateway (Optional)

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.

3.  Select the **Managed Omni Gateway** tab.

4.  Click the name of the gateway to upgrade.

5.  Click **Settings** in the navigation menu.

6.  If a newer version is available, the **Version** field shows an **Update available** tag.

7.  Click the padlock symbol next to the version and **Update available** tag.

8.  Click the **Apply Changes** button.  
    A status message (**Your gateway is being updated**) appears while the upgrade is being applied.
    A success message (**Your gateway has been successfully updated**) appears when the upgrade is
    complete.

9.  Click **Dashboard** in the navigation menu to view your gateway status.

## Delete Managed Omni Gateway

You can delete a Managed Omni Gateway using Anypoint Runtime Manager.

### Before You Begin

If there are any APIs associated with the gateway you want to delete, you must either move the APIs
to another gateway or delete the APIs. After any associated APIs are moved or deleted, follow these
steps to delete a gateway and confirm the deletion.

### Delete Gateway

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.

3.  Select the **Managed Omni Gateway** tab.

4.  Click the name of the gateway to delete.

5.  Ensure the action menu button says **Delete Gateway**. If it says **Stop Gateway**, click the
    down arrow part of this button, and select **Delete Gateway** to change the action.

6.  Click the action menu button **Delete Gateway**.

7.  Verify that you delete the correct gateway in the confirmation dialog.

8.  Click **Yes, Delete**.  
    A status message (**Your gateway is being deleted**) appears while the action is applied. A
    success message (**Your gateway has been successfully deleted**) appears when the action is
    complete.

> [!NOTE] If you delete a gateway, you lose its configuration history.
