---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Delete an Instance of Self-Managed Omni Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To delete a gateway and its replicas in Runtime Manager:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Omni Gateways** in the navigation menu.

3.  Click the action menu button for the gateway that you want to delete.

4.  Click **Delete gateway**.

If there are APIs associated with the gateway you want to delete, Runtime Manager displays a message
that prompts you to either:

- Move the associated APIs to another gateway.

- Delete all associated APIs.

Once you moved or deleted all the associated APIs, follow the steps previously described to delete a
gateway and confirm the deletion.

## Omni Gateway Status

The following table describes the meaning of each gateway status:

<table><colgroup><col> <col></colgroup><thead><tr><th>Status Name</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Running</p></div></div></td><td><div><div><p>Gateway is connected to the platform, and you can add APIs to it.</p></div></div></td></tr><tr><td><div><div><p>Not Running</p></div></div></td><td><div><div><p>Gateway is not connected to the platform.</p></div></div></td></tr><tr><td><div><div><p>Deleting</p></div></div></td><td><div><div><p>Gateway is in the process of being deleted.</p></div></div></td></tr><tr><td><div><div><p>Deleted</p></div></div></td><td><div><div><p>Gateway was deleted from the platform. It stops accepting API requests and configuration changes, and stops reporting metrics.</p></div></div></td></tr></tbody></table>

Deleted gateways are shown with status `Deleted` for 30 days before the status is removed from the
gateways list.

> [!NOTE] If you delete a gateway, you lose its configuration history and can’t recover it.
