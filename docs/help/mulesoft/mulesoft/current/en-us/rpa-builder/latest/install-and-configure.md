---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b29444374ad81691516730780f7133b2d5be6afbf5ca4242856e9315df83e59f
title: Installing and Configuring RPA Builder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/install-and-configure.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/install-and-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aecfd8b95a3f57cbf82ac5177a785a11c543c67c9e133eefdc9fb6d79373a576
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Installing and Configuring RPA Builder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After downloading and installing RPA Builder, configure the connection with RPA Manager and
configure the necessary system parameters in your Windows installation to improve the overall
performance of your system and improve text recognition features. You can also customize the RPA
Builder UI to match your preferences.

## Download and Install RPA Builder

1.  Download the latest RPA Builder installer from the **Home** page of RPA Manager.

2.  Right-click the installer file and select **Run as Administrator**.

3.  Continue the installation process until it finishes.

4.  Ensure you have the
    [required privileges](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-privilegesbymodule#privileges-of-the-rpa-builder-category)
    assigned in RPA Manager.

    See
    [Assign Privileges to a Users](https://docs.mulesoft.com/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)
    for instructions. If you are in doubt, contact your organization’s RPA administrator.

## Connect RPA Builder with RPA Manager (Anypoint Platform)

After opening RPA Builder for the first time, configure the connection with RPA Manager using your
Anypoint Platform credentials:

1.  Provide your RPA Manager instance address.

    ![The Anypoint Platform login screen prompt to configure the RPA Manager address](/mulesoft/current/en-us/rpa-builder/latest/_images/anypoint-rpa-org-log-in.png)

    Use **Proxy Settings** to configure a specific proxy to connect with Anypoint Platform.

    By default, **Use System Proxy Settings** is enabled so that RPA Builder uses the same proxy
    configuration your system uses to access internet.

2.  Log in using your Anypoint Platform account.

    ![The Anypoint Platform login screen prompt to configure the login credentials](/mulesoft/current/en-us/rpa-builder/latest/_images/anypoint-rpa-user-log-in.png)

After you log in, RPA Builder remains connected using the specified Anypoint Platform credentials.

To connect to a different RPA Manager instance or use other login credentials:

1.  In the top menu bar, navigate to **Options > Account**.

2.  Click **Sign out**.

3.  Provide the new RPA Manager address and login credentials.

## Connect RPA Builder with RPA Manager (Legacy)

If your organization is not migrated to Anypoint Platform, provide your RPA Manager user credentials
to establish the connection after opening RPA Builder for the first time:

1.  In the top menu bar, select **Options** > **Repository**. (This menu opens automatically the
    first time you open RPA Builder)

2.  Configure the required values:

    ![The RPA Builder Repository settings](/mulesoft/current/en-us/rpa-builder/latest/_images/repository-settings.png)

    - **RPA Manager Address**

      The URL of the RPA Manager instance RPA Builder connects to. Do not specify the protocol
      (`https://`) as part of this value.

    - **User Name**

      The RPA Manager user name that RPA Builder uses to log in.

    - **Password**

      The RPA Manager password that RPA Builder uses to log in.

    - **Proxy Settings**

      Use to configure a proxy to connect to RPA Manager.

      By default, **Use System Proxy Settings** is enabled so that RPA Builder uses the same proxy
      configuration your system uses to access internet.

3.  Click **Test Connection** and confirm that the login succeeds.

    If the login attempt fails, verify the provided details and try again.

4.  Click **OK**.

## See Also

- [Checking System Parameters](https://docs.mulesoft.com/rpa-builder/latest/checking-system-parameters)

- [UI Overview](https://docs.mulesoft.com/rpa-builder/latest/ui-overview)

- [Modifying the User Interface](https://docs.mulesoft.com/rpa-builder/latest/modify-user-interface)
