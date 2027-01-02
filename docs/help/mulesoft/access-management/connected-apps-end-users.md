---
product: Access Management
version: master
---

# Anypoint Platform Connected Apps for End Users

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Delegate API access and sign in to third-party applications using your Anypoint Platform
credentials. You can also view connected apps created in your root organization or business groups.

> [!NOTE] The organization administrator must set up and integrate the connected app before you can
> grant access to it. See
> [Anypoint Platform Connected Apps for Developers](connected-apps-developers).

To grant access to a connected app:

1.  In the **Authorize App** dialog, click **Grant Access**.

    You can see which organization is requesting access to data and how the data is used. After you
    click **Grant Access**, the app is authorized to access the data indicated in the **Authorize
    App** dialog.

    ![App authorization with username and a list of permissions granted to the app](_images/connected-apps-authorize.png)

## Manage Third-Party Apps

You can manage authorized third-party apps in your profile settings:

1.  Click your profile icon and select **Profile**.

    ![A user’s profile that contains authorized connected apps and their scopes](_images/connected-apps-in-profile.png)

The **Application Name** column lists the name of the app the user is sharing data with.

The **Scopes** column lists the token granted to the app and the permissions the connected app has.

If an organization administrator blocks an app, you can’t authorize the app to access your
information.

Because most applications are developed by third parties, MuleSoft is not liable for how an app uses
the data it’s requesting access to. You can navigate to the developer information link and contact
the application’s admin if you have questions or concerns about the application.

## See Also

- [Anypoint Platform Connected Apps for Developers](connected-apps-developers)

- [Anypoint Platform Connected Apps for Organization Administrators](connected-apps-org-admin)
