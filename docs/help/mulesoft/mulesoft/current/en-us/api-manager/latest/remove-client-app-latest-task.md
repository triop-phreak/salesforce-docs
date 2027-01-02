---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aec788df05b057c4eeb6ef6ef9c2c5067e25c560facc1570146997723bc1b107
title: Revoke and Delete API Contracts
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/remove-client-app-latest-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/remove-client-app-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 71c4665d57f0bbf7072b18e00ce0f38af8baa8cca5108bb39f87e968617180b9
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Revoke and Delete API Contracts

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

As the Organization Administrator of the root organization, you can revoke or delete a contract that
is providing an application access to your API. When you revoke a contract, you can restore the
contract at any time.

Deleting a contract deletes the approved contract from Anypoint Exchange. Revoking a contract blocks
the client application from accessing the API. When you revoke a contract, you can either restore or
delete the contract anytime. Before you delete a contract, you must first revoke it.

To delete a contract with an application:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API instance for which you want to revoke
    access.

3.  Click the `<api version>:<api instance or label>` link, for example, `v1:16046365`.

4.  Click **Contracts**.

5.  For the application for which you want to revoke access, click **Revoke**.

    The **Restore** and **Delete** options appear.

6.  To delete the contract, click **Delete**.

## See Also

- [Requesting Access to API Instances from Exchange](https://docs.mulesoft.com/exchange/to-request-access)

- [Removing API Instance Contracts](#)

- [Obtaining Client ID and Client Secret Credentials of a Client Application](https://docs.mulesoft.com/api-manager/latest/access-client-app-id-task)
