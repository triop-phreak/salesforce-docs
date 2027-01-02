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

- [Requesting Access to API Instances from Exchange](../../exchange/to-request-access)

- [Removing API Instance Contracts](#)

- [Obtaining Client ID and Client Secret Credentials of a Client Application](access-client-app-id-task)
