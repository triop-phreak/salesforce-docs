---
product: Access Management
version: master
---

# To Test External Identity

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After configuring your organization’s external identity provider, test the integration. Obtain your
organization’s signin URL, for example:
`https:/anypoint.mulesoft.com/accounts/login/{organization-domain-name}` by following these steps:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Settings** tab.

6.  Copy your organization name from the Domain Name field.

7.  Sign out of your Organization Administrator account in Anypoint Platform.

8.  Navigate to your organization’s signin URL.

    You are redirected to your identity provider.

9.  Sign in to your identity provider with a test user managed by your identity provider.

    After authenticating, you are redirected back to Anypoint Platform as an authenticated user.
