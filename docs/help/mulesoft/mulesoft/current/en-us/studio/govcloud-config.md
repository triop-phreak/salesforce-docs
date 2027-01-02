---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5900999702c0504a59d3997db6ea97e2b04208847d58221581b8a9aa3ea313e5
title: Access MuleSoft Government Cloud from Anypoint Studio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/govcloud-config.md
canonical_url: https://docs.mulesoft.com/studio/govcloud-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4e9726658b6da724f393003d898c3434af578e7a06d5aec793721ea71739496
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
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

    ![Anypoint Studio highlighted in the navigation bar.](/mulesoft/current/en-us/reuse/_images/studio-anypoint-platform-settings.png)

3.  Under **Region Settings**, select **GOV** from the drop-down menu.

    ![A dropdown menu with options for selecting a region, including US, EU, GOV, and Other](/mulesoft/current/en-us/studio/_images/gov-region-selection.png)

4.  Select **Apply and Close**.

## Configure your MuleSoft Government Cloud User Login

Because MuleSoft Government Cloud requires you to use a two-factor authentication (2FA) method, you
must configure your identity provider (IdP) information to access it:

1.  Open the preferences view in the manner appropriate to your OS:

    - In macOS, either navigate to **Anypoint Studio** > **Preferences…​** or press `cmd + ,`.

    - In Windows and Linux, navigate to **Window** > **Preferences…​**.

2.  Expand **Anypoint Studio** in the left navigation bar, select **Authentication** > **Add**.

    ![A window that displays the Anypoint Platform authentication settings, including a username text field, an Add button, and a Remove button](/mulesoft/current/en-us/studio/_images/preferences-authentication-add.png)

3.  In the **User Login** UI, select **Configure**.

    ![An arrow points to a button labeled ](/mulesoft/current/en-us/studio/_images/login-configure.png)

4.  In the pop-up window, select **External Identity** and your MuleSoft Government Cloud
    organization’s domain.

    ![A user login window with a field for organization domain](/mulesoft/current/en-us/studio/_images/user-login-custom-domain.png)

    Talk to your organization administrator if you don’t know your organization’s domain.

5.  Click **OK**.

6.  Add your MuleSoft Government Cloud credentials and sign-in.

## See Also

- [MuleSoft Government Cloud Documentation](https://docs.mulesoft.com/gov-cloud/)
