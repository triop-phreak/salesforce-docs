---
product: Access Management
version: master
keywords: environments, production environment, sandbox environment, design environment, client provider, client ID, client secret, Anypoint Access Management
---

# Anypoint Platform Environments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Platform lets you create and manage separate deployment environments for APIs and
applications. Organization Administrators manage environments in Anypoint Access Management. They
create, modify, and delete environments, associate client providers with them, and view the client
ID and client secret of each environment. Environments are independent from each other, so you can
test applications under the same conditions as your production environment.

## Types of Environments

Anypoint Platform supports three types of environments: production, sandbox, and design.

- **Production environment**: Provides a production environment where you can deploy applications
  and APIs publicly.

- **Sandbox environment**: Provides useful environments for development and testing. By default,
  Anypoint Platform accounts are created with one sandbox environment with one virtual core (vCore)
  assigned to it.

  Sandbox environments enable you to safely test an application without affecting the production
  environment. For example, you can create a sandbox environment for a QA team where they can test
  new releases of applications before deploying in production. You can add users to a sandbox
  environment without permitting them to access the production environment. This helps to secure
  your production environment and eliminate the risk of a developer accidentally changing an
  application in production. Once you are sure an application is safe to expose to users, you can
  promote the application from a sandbox environment to a production environment.

- **Design environment**: Enables you to test and run applications at design time. Design Center
  uses this environment. By default, a new Anypoint Platform account contains one design environment
  with one vCore assigned to it. Only applications deployed from Design Center can target this
  environment; you can’t deploy an application to a runtime registered in the Design environment
  using Anypoint Runtime Manager.

## Grant Users Access to an Environment

You can’t grant users access to an environment directly. Grant access through role permissions
instead. For the steps, see [Assigning Permissions to Roles](roles#assigning-permissions-to-roles).

## Create an Environment

You create an environment from the **Environments** tab of your root organization in Anypoint Access
Management. To create an environment:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Environments** tab.

6.  Click **Add Environment**.

7.  Enter a name for the environment.

8.  Select the environment type.

    > [!NOTE] You can’t change the environment type after you create your environment.

9.  Select at least one [client provider](managing-api-clients) for your environment.

10. Optionally, if you added more than one client provider, click **Set as default** to designate a
    default client provider. If you don’t select a default client provider, the first client
    provider that you added is the default.

11. Click **Create**.

![The Environments tab of the root organization in Anypoint Access Management](_images/environments.png)

> [!NOTE] Depending on your CloudHub subscription, you might have restrictions on the number and
> type of environments you can create.
>
> If you create an environment with the same name as an existing environment, Anypoint Platform
> appends `-<n>` to the name of the new environment. `<n>` is an incremental number.

## Modify or Delete an Environment

From the **Environments** tab of your root organization in Anypoint Access Management, you can
rename an environment, change its client providers, or delete it. To modify or delete an
environment:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Environments** tab.

6.  Click the name of the environment. You can perform one of the following actions:

    - Modify the environment:

      - Enter a new name for the environment.

      - Add at least one client provider. For the steps, see
        [Associate a Client Provider with an Existing Environment](#add-an-idp-to-an-existing-environment).

      - Designate a default client provider if the environment uses more than one client provider.

        Click **Update** to save your changes.

    - Click **Delete** to delete the environment.

## View the Client ID and Client Secret for an Environment

Each environment has a client ID and a client secret that the environment uses for authentication.
To deploy proxies or APIs to CloudHub, you must use these values to configure a customer-hosted Mule
runtime or a legacy API Gateway.

To view the client ID and client secret for an environment:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Environments** tab.

6.  Click the name of the environment whose client ID and client secret you want to view.

> [!NOTE] To change the client secret for an environment, see
> [How to set or reset environment client\_secret in Anypoint Platform](https://help.salesforce.com/s/articleView?id=001115221&type=1),
> or contact your customer support representative.

## Associate a Client Provider with an Existing Environment

If your organization administrator provides multiple [client providers](managing-api-clients) for
your organization, you can associate those client providers with existing environments. If you did
not associate a client provider with the environment when you created it, the default client
provider is the Anypoint Platform client provider.

To associate a client provider with an existing environment:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Environments** tab.

6.  Click the name of the environment.

7.  In the **Client Provider** field, select at least one client provider.

8.  If you added more than one client provider, click **Set as default** to designate a default
    client provider.

9.  Click **Update**.

Associating a client provider with an existing environment applies only to new APIs in that
environment. To change the client provider for an existing API,
[edit the API in Anypoint API Manager](../api-manager/latest/edit-api-endpoint-task) and select the
client provider from the **Client provider** dropdown.

## Remove a Client Provider from an Environment

You can remove a client provider from an environment at any time. However, before you remove the
default client provider, specify another client provider as default.

When you remove all external client providers from an environment, the built-in Anypoint Platform
client provider becomes the default client provider for that environment.

To remove a client provider from an environment:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Environments** tab.

6.  Click the name of the environment.

7.  If the client provider that you want to remove is the default, click **Set as default** next to
    the name of a different client provider.

8.  Click the **Remove** button next to the name of the client provider that you want to remove.

9.  Click **Update**.

Anypoint Platform removes the client provider from the environment. Assets and APIs that were
associated with the removed client provider continue to use it until you associate them with a new
client provider.

## See Also

- [Using Roles to Manage Permissions](roles)

- [Anypoint Platform Business Groups](business-groups)

- [Client Management in Anypoint Platform](managing-api-clients)

- [Managing Users](users)
