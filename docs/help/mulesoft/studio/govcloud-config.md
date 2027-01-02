---
product: Studio
---

# Access MuleSoft Government Cloud from Anypoint Studio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio allows you to connect to the MuleSoft Government Cloud region.

## Configure Studio to Access The MuleSoft Government Cloud Region

To configure Studio to connect to MuleSoft Government Cloud:

1.  Open the preferences view in the manner appropriate to your OS:

    - In macOS, either navigate to **Anypoint Studio** > **Preferences…​** or press `cmd + ,`.

    - In Windows and Linux, navigate to **Window** > **Preferences…​**.

2.  Expand **Anypoint Studio** in the left navigation bar, and select **Anypoint Platform**.

    ![Anypoint Studio highlighted in the navigation bar.](../reuse/_images/studio-anypoint-platform-settings.png)

3.  Under **Region Settings**, select **GOV** from the drop-down menu.

    ![A dropdown menu with options for selecting a region, including US, EU, GOV, and Other](_images/gov-region-selection.png)

4.  Select **Apply and Close**.

## Configure your MuleSoft Government Cloud User Login

Because MuleSoft Government Cloud requires you to use a two-factor authentication (2FA) method, you
must configure your identity provider (IdP) information to access it:

1.  Open the preferences view in the manner appropriate to your OS:

    - In macOS, either navigate to **Anypoint Studio** > **Preferences…​** or press `cmd + ,`.

    - In Windows and Linux, navigate to **Window** > **Preferences…​**.

2.  Expand **Anypoint Studio** in the left navigation bar, select **Authentication** > **Add**.

    ![A window that displays the Anypoint Platform authentication settings, including a username text field, an Add button, and a Remove button](_images/preferences-authentication-add.png)

3.  In the **User Login** UI, select **Configure**.

    ![An arrow points to a button labeled ](_images/login-configure.png)

4.  In the pop-up window, select **External Identity** and your MuleSoft Government Cloud
    organization’s domain.

    ![A user login window with a field for organization domain](_images/user-login-custom-domain.png)

    Talk to your organization administrator if you don’t know your organization’s domain.

5.  Click **OK**.

6.  Add your MuleSoft Government Cloud credentials and sign-in.

## See Also

- [MuleSoft Government Cloud Documentation](../gov-cloud/)
