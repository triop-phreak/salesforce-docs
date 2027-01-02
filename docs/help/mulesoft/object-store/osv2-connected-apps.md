---
product: Object Store
---

# Configuring Connected Apps

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Connected Apps feature enables you to integrate external applications with Anypoint Platform by
providing access to those applications without sharing your user credentials.

For information about Connected Apps, see
[Connected Apps in Anypoint Platform](../access-management/connected-apps-overview) and
[Anypoint Platform Connected Apps for Developers](../access-management/connected-apps-developers).

## Configure a Connected App in Access Management

To create a Connected App with object store scopes:

1.  In Anypoint Platform, go to **Access Management**.

2.  In the Access Management navigation menu, click **Connected Apps**.

3.  Click **Create App**.

    1.  Specify a name for the app.

    2.  Select **App acts on its own behalf (client credentials)**.

    3.  Click **Add Scopes**.

    4.  Select the object store scopes to apply:

        ![Scopes for Object Store connected apps](_images/os-conn-apps-scopes.png)

    5.  Click **Next** and select the business groups and environments to apply the scopes to.

    6.  Click **Review**.

    7.  Click **Add scopes** or **Cancel** to cancel your changes.

4.  Click **Save** or **Cancel** to cancel your changes.

5.  From the **Connected Apps** page, click **Copy Id** and **Copy Secret** for the app you just
    created.

    Use this client ID and client secret to get the access token required to authenticate with the
    Object Store v2 API.

## Configure a Connected App Using the API

For information about configuring a connected app using the API, see
[How to create connected apps using the API](https://help.salesforce.com/s/articleView?id=001115949&type=1).

## Object Store Scopes

Object store scopes apply to all stores in the given organization and environment. Unless otherwise
noted, these scopes apply to both object stores and Object Store v2 object stores.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Scope in UI</th><th>Scope in API</th><th>Description</th></tr></thead><tbody><tr><td><p>Manage stores</p></td><td><p><code>manage:store</code></p></td><td><div><div><p>Create, read, update, and delete stores.</p></div></div></td></tr><tr><td><p>Manage stores data</p></td><td><p><code>manage:store_data</code></p></td><td><div><div><p>Perform all store operations including data, partition, and confirmation APIs.</p></div></div></td></tr><tr><td><p>View stores</p></td><td><p><code>read:store</code></p></td><td><div><div><p>Read store details.</p></div></div></td></tr><tr><td><p>Manage store clients (object store only)</p></td><td><p>Not Available</p></td><td><div><div><p>Manage all clients of a cloud store.</p></div><div><p>This scope doesn’t apply to Object Store v2.</p></div></div></td></tr><tr><td><p>View store clients (object store only)</p></td><td><p>Not Available</p></td><td><div><div><p>View all clients of a cloud store.</p></div><div><p>This scope doesn’t apply to Object Store v2.</p></div></div></td></tr></tbody></table>
