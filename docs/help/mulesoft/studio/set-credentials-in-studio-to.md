---
product: Studio
---

# Add Your Anypoint Platform Account to Access Organization Resources

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add your Anypoint Platform user account to enable Anypoint Studio to access resources in your
organization. You can add as many Anypoint Platform user accounts as you need.

To add your account, you must configure your Anypoint Platform user account credentials:

1.  In the top menu bar, navigate to **Anypoint Studio** > **Preferences**.

2.  Select **Anypoint Studio** in the left navigation bar > **Authentication** > **Add**:

    ![The Preferences window displays authentication settings, with an option to Add](_images/preferences-authentication-add.png)

3.  Enter your username and password for your Anypoint Platform user, and select **Sign in**.

4.  Select **Apply and close**.

When adding a new credential for the first time, Studio notifies you that a new main password has
been created. Additionally, Studio prompts you to create two recovery questions to use in case you
forget your main password.  
See [Protect Your Credentials with Secure Storage in Anypoint Studio](secure-storage) for more
information.

> [!TIP] In every operation related to the platform, you see a toolbar that enables you to change
> accounts and/or business groups, if applicable. You can also add more accounts from this toolbar.
>
> For example, you can add or change user accounts when selecting **Search in Exchange** from the
> Mule Palette view:
>
> ![A form for adding modules to a project, with a username field and an ](_images/studio-credentials-exchange.png)

## Configure Access for External Identity Providers

1.  In the top menu bar, navigate to **Anypoint Studio** > **Preferences**.

2.  Select **Anypoint Studio** in the left navigation bar > **Authentication** > **Add**:

    ![The Preferences window displays authentication settings, with an option to Add](_images/preferences-authentication-add.png)

3.  Select **Configure**:

    ![A login screen for Anypoint Platform with a highlighted Configure button](_images/configure-authentication-idp.png)

4.  Select **External Identity**.

5.  Enter your organization’s domain name, and select **OK**.  
    Consult your organization administrator if you don’t know your organization’s domain.

    ![A login form for an Anypoint Platform account, with fields for username, password, and organization domain](_images/authentication-external-identity.png)

6.  Select the external identity provider you want to use.

7.  Select **OK**.

8.  Enter your username and password for your external identity provider.

9.  Select **Sign in**.

10. Select **Apply and close**.

## See Also

- [Publish a Project to Exchange](export-to-exchange-task)

- [Import an API Specification from Exchange](import-api-specification-exchange)
