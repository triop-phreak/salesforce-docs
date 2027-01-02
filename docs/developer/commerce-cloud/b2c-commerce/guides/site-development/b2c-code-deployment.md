---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9312ad8067e1cd948df41b039f8b9fbba70b046acf90ed5dce3d0f190a7af938
title: Code Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/site-development/b2c-code-deployment.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-code-deployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5035b4463b0c26e79477bea433c32c236cb85d67dc5476a361edd5e9a2a6ecd9
products:
  - B2C Commerce
---
# Code Deployment

Manage code versions and securely upload code.

## Code Versions

B2C Commerce supports multiple custom code versions uploaded to the system at the same time. The code is arranged in a top-level directory, called `Version Directories.` Name each directory in accordance with your versions, for example, `v12` or `summer_release`.

### Code Versions and the Active Version

When developing your storefront, select one _active_ code version with which to work by clicking App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then selecting **Administration** > **Site Development** > **Code Deployment**. Select a version directory as the active version for a site. All templates, pipelines, scripts, and images are taken from this _active_ version.

B2C Commerce automatically and asynchronously removes the oldest code versions on all instance types. The active code version and the previously active code version aren't included in this process. Configure the number of retained code versions.

Roll back your storefront to a previous version if necessary. Develop your application with a newer version while maintaining an active storefront on a stable code base.

B2C Commerce doesn't let you upload code using a .zip file containing a distinct code version. Instead, you must upload your cartridge. Most development teams have a regular method for uploading code to staging.

#### Troubleshooting Tip for Code Versioning

If you get the following error when you try to view the storefront, check that you're uploading your cartridge to the current code version.

```
Technical Page There were technical problems while the request was being processed!
Executed Request:
Default Technical Details: System template default used directly or indirectly in custom site
```

**note:** Plan to test a new code version first on a Staging instance before moving it to the Production instance.

### Code Uploads to an Active or Inactive Version

Upload code to a Staging instance, then replicate it to Development or Production.

Direct code uploads are allowed only on Staging and Sandbox instances. Production and Development instances block all writing operations on source code folders, so you can't upload code to them directly, whether the version is active or inactive. To update code on these instances, replicate it from Staging.

### Code Compatibility Mode

Specify the active compatibility mode (API version). B2C Commerce supports activating a new compatibility mode or reverting to the previously active compatibility mode.

Replicate code to another system. Code Replication transports the active code version from the staging instance to the target production or development instance.

**note:** The term `Compatibility Mode` is interchangeable with the term `API Version.`

## Manage Code Versions

A code version is a folder that contains custom cartridges. An instance uses the currently active code version. Upload additional code versions to a Staging or Sandbox instance via WebDAV. These versions can be activated later, or kept for code rollbacks. On Development and Production instances, replicate code versions from Staging.

A compatibility mode can be assigned to each code version and is activated when the code version is activated. Code versions that haven't been explicitly assigned to a compatibility mode are marked with an asterisk (\*) and assume the current active compatibility mode. Selectable compatibility modes are those that are newer than the active compatibility mode, in addition to the previously active compatibility mode. You can't select a compatibility mode that is older than the previously active one.

The platform automatically and asynchronously removes the oldest code versions on all instance types. The active code version and the previously active code version aren't included in this process. Configure the number of retained code versions (see below).
The platform automatically and asynchronously removes the oldest code versions on all instance types. The active code version and the previously active code version aren't included in this process. You can configure the number of retained code versions (see below).

### Manage Code Versions with the B2C Commerce CLI

Instead of manual uploads via Business Manager, you can use the CLI to push and activate code versions in a single step. This is the recommended method for GitHub Actions or Jenkins pipelines. First, see [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/b2c-developer-tooling.md) to install the tool and authenticate.

Once configured, use the CLI to push and activate a code version:

```bash
# Deploy cartridges and activate the code version
b2c code deploy --code-version <version_name> --reload
# Or activate separately
b2c code activate <version_name>
```

For local development, use `b2c code watch` to continuously sync cartridge file changes to your sandbox so edits are reflected immediately without a full redeploy:

```bash
b2c code watch --code-version <version_name>
```

For a complete list of code deployment CLI commands, see [Code Commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/code.html).

### Manage Code Versions with Business Manager

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Sites** > **Manage Sites**. You must assign custom cartridges to sites.

2.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Code Deployment**.

    On the Manage Code Versions page, there are two timestamp columns:

    - Modification time: Ddate and time the code was created or last updated on the instance.
    - Activation time: Date and time of the last code activation.

      The timestamp changes after an activation, roll back (for the new active version), or replication. Code versions that weren't activated don't show an activation time, for example, a new code version.

      If you upload code changes without creating a new cartridge, activation time represents the date and time the code initially went live on a Production instance.

3.  Click a link in the Code Version column.

    The Version Summary page opens, where you can drill down into the code via WebDAV.

4.  Click a compatibility mode link to view a list of available compatibility modes.

    The Compatibility Mode page opens with a list of available compatibility modes.

    - The currently active compatibility mode
    - The previously active compatibility mode
    - Any new compatibility modes that you can select
      Each compatibility mode provides a Change Docs link that provides a summary of applicable changes and a Documentation link to the respective API documentation.

5.  Click **Back** to return to the Manage Code Versions page.

6.  To rename a code version, click **Rename** beside a code version in the list.

    Renaming a code version also changes the respective entries in the version file.

7.  To activate a code version, click **Activate** beside a code version in the list.

    It isn't possible to select a compatibility mode older than the previously active one.

    A code version is activated by adding its folder to the list of folders in which the server looks up resources. At the same time, the folder of the previous active code version is removed from the list.

    The features included in the new code version are immediately available. Cached items (which might be dependent on a change to the compatibility mode) are cleared after activating a new code version.

8.  Click **Rollback** to automatically activate the previous code version, if this code version is still installed.

    If the previous code version is no longer available (it has been deleted), the rollback fails. The action also activates the compatibility mode associated with the previous code version.

9.  Select one or more inactive code versions and click **Delete** to delete them. You can't delete the active code version.

10. Click **Add** to create a new empty code version. The new code version will be set to the currently active compatibility mode.

    To protect B2C Commerce against directory traversal attempts when creating or renaming a custom code version, an exception is thrown on any attempts to access a parent directory or sub-directory. For example, you can't pass `my/new/version` when creating or renaming a custom code version. The effective version name is the end of the expression, in this case, `version`. This type of input results in an error.

11. To configure the number of retained code versions:

    1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration > Site Development > Code Deployment** (admin user only).

    2.  In the Code Version Retention section, enter the number of retained code versions (3 to 20, the default is 10).

        The initial value for existing customers is 0, which means that the feature is disabled. If you activate this feature (by setting a value other than 0) only Salesforce Support can reset it to 0. All newly provisioned instances have a default of 10.

    3.  Click **Apply**.

12. To work with a single version:

    1.  Click the code version name link.

        The Code Version Summary page opens.

        This page provides a detailed view of the code version. The top section provides summary information, while the bottom section provides a paged list view of resources that are part of the code version. The list view shows files regardless of where they are located within the code version (that is, regardless of cartridge and subdirectory).

    2.  Click **Activate** to activate this code version.

    3.  Click **Download** in the top section to download the entire code version, or click **Download** beside an individual file to download that file.

    4.  Use the File Filter to search for a file or set of files.

## Code Version Best Practices

As a best practice, maintain consistent use of version numbers for each software update.

It is tempting to simply upload a fix to a current production directory. But if there are problems, this approach doesn't permit quick roll backs. This approach can also cause unnecessary delays in addressing a potentially critical situation.

Using version numbers consistently helps development and support teams diagnose and fix issues in a timely manner. If a new version causes issues that were unknown during the test phase, support can roll back to a previous known working version. Being able to roll back is especially helpful if a version makes the system unstable and support is required to respond in a 24x7 environment. With versioning, the development team can review specific code fixes within the context of multiple previous versions.

## Compatibility Modes

_Compatibility mode_ refers to a B2C Commerce API version that includes changes that affect backward compatibility with the previous API version.

Not every API version affects backward compatibility, so only some API versions have a compatibility mode. Use API versioning to actively select from multiple compatibility modes, with the full knowledge and acceptance of incompatible changes. Select the compatibility mode to maintain your customizations on a previous compatibility mode, while B2C Commerce introduces new functionality in one or more newer compatibility modes.

Selectable compatibility modes are newer than the active compatibility mode, in addition to the previously active compatibility mode. You can't select a compatibility mode that is older than the previously active one.

**note:** Not every release introduces an API version or compatibility mode. We try to keep the number of API compatibility modes to a maximum of two per year.

B2C Commerce supports a single _active_ compatibility mode; and maintains a reference to the previously active compatibility mode, to which you can revert, if necessary.

The complete list of compatibility modes available at any time consists of:

- The currently active compatibility mode
- The previously active compatibility mode
- Any new compatibility modes you can activate

When your system was initially provisioned, the active compatibility mode was set to the latest (or most recent) compatibility mode. For example, if you initially provisioned with version 2.10.6, then the active compatibility mode is 2.10.6 because 2.10.6 introduced a corresponding 2.10.6 API version (compatibility mode).

Specify how many code versions to retain. The oldest, except for the active and previously active code versions, are automatically removed by B2C Commerce (Sandboxes only).

### API Documentation

A single API documentation set describes multiple compatibility modes at the class and method level, and potentially multiple compatibility modes for certain methods.

### When Do You Need to Change Your Application?

Before activating a new compatibility mode, it's important that you understand the behavioral changes the new mode brings. If the change impacts your application, you might need to modify your application to make it function correctly with the changes and then test. Roll back to the previously active compatibility mode only if your code is compatible with the old mode (API version). If you write code that takes advantage of the API of a newer version that is incompatible with the old version, roll back only if you also revert the respective code.

When using API versioning, you must pay close attention to certain situations:

- All cartridges in an application must use the same active compatibility mode.
- There can be only one active compatibility mode at a time (no wildcard support).
- Change the compatibility mode on all instances, but we don't recommend changing the mode directly on Production.
- Avoid using different compatibility modes on Staging and Production.

## Configure Secure Code Uploads

Upload code securely to a Staging instance with two-factor authentication. The upload goes to the WebDAV folder. Salesforce enforces these restrictions. You can't change them in Business Manager. Only Salesforce Customer Support can revert them.

- For a human user, use an Account Manager username and password, or an access key in place of the password, as the first factor. See [Create an Access Key for Logins for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&type=5).
- For an automated deployment script, get an authorization token from Account Manager and use that token as the first factor. See [OCAPI OAuth 2.0](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/oauth.html) for details about authenticating an API client. Also see [WebDAV Client Permissions](https://help.salesforce.com/s/articleView?id=cc.b2c_web_dav_client_permissions.htm&type=5) and [WebDAV Authentication and Authorization in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_webdav_authentication_and_authorization.htm&type=5).

The second factor for code uploads to Staging is always a client certificate. To generate a certificate, see [Generate, Sign, and Use Client Certificates for Secure Code Uploads](#generate-sign-and-use-client-certificates-for-secure-code-uploads). On Hyperforce, see [Generate, Sign, and Use Client Certificates for Secure Code Uploads (Hyperforce)](#generate-sign-and-use-client-certificates-for-secure-code-uploads-hyperforce).

## Deploy and Replicate Code

Use Business Manager to replicate code from Staging to Development, and then from Staging to Production.

1.  Make sure you have the current updated version of the API on which the instance is running.

    1.  Make sure that deprecated APIs are accounted for in your application. (Check the `WebDav/Sites/Logs/deprecation/` directory on your server for a full list of deprecated APIs in use.) This makes sure that references to deprecated APIs are removed before the API is discontinued.

    2.  Make sure that any sandbox used for site development is upgraded at the same time as the Primary instances.

2.  Merge code in the code repository.

3.  Retrieve the collective changes from the code repository, then deploy the code to a Build/Merge instance.

4.  Use Business Manager to create a new B2C Commerce version directory on the Staging instance.

    1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Code Deployment**.

    2.  Select an active version for the Staging instance.

5.  Provide a readme.txt file in the cartridge that lists the code fixes/enhancements in this version.

6.  Copy the cartridge to the newly created version directory on Staging via WebDAV.

7.  Replicate the code version from Staging to the Development instance. Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Replication** > **Code Replication**, and select the Development instance. Test the new version on Development.

8.  Push the tested version to the Production instance for live usage. Use Business Manager to push code from Staging to Production. Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Replication** > **Code Replication**. The replication process takes the current active version directory, creates the same version directory, then copies the cartridge code from Staging to Production.

**important:** You _must_ follow these steps for each version that is being replicated from Staging to Development and from Staging to Production. If any change, no matter how insignificant, is made to a site, it must be delivered via a version change. A new version must be created, even if it's intended to find or fix an issue that occurs with a new version, so that if a problem exists, the site can be rolled back to a known working version as quickly as possible.

## Generate, Sign, and Use Client Certificates for Secure Code Uploads

Two-factor authentication to upload code securely to the staging instance requires a username and password or authentication token as one factor and a client certificate as the second factor. Generate the client certificate and sign it with a key provided by Salesforce. Generate multiple client certificates with different expiration dates.

You must have a B2C Commerce `Certificate.zip` file to complete this procedure. Salesforce typically provides the `Certificate.zip` file as part of the realm provisioning request. Request a `Certificate.zip` file from Salesforce Customer Support if needed.

**important:** Before performing the steps in this section, make sure that your certificate is valid. Otherwise, when you attempt to upload the pkcs12 file, you will receive a `ca key too small` error. If this happens, request a new Certificate.zip file from Salesforce Customer Support.

The `Certificate.zip` file contains the following files:

- `{\<name>}.key`
- `{\<name>}.crt`
- `{\<name>}.srl`
- `{\<name>}.txt`

_\<name>_ is a unique identifier that reflects your instance or company name, plus a serial number. For `{\<name>}.srl` only, the serial number isn't included in the file name.

The `{\<name>}.txt` file contains the passphrase used to access the key. You must provide this passphrase every time you sign a key request.

The files in `Certificate.zip` are highly sensitive. A best practice is to provide the files to only a single trusted employee within your organization, typically the administrator of your B2C Commerce instances.

1.  If you're using Windows, install OpenSSL on your machine.

    If you're using MacOS or Unix operating system, you don't have to install OpenSSL. OpenSSL is provided as part of the operating system.

    1.  Download a Windows OpenSSL client from the following location: [http://www.slproweb.com/products/Win32OpenSSL.html](http://www.slproweb.com/products/Win32OpenSSL.html)

    2.  Accept the default installation instructions. OpenSSL is installed to `C:\OpenSSL`.

        These instructions assume the default installation location.

2.  Create a certificate request.

    1.  Unzip the `Certificate.zip` file.

        If you're using Windows, unzip the contents of the file to the `C:\OpenSSL\bin` directory. If you're using MacOS or a Unix operating system, use any directory of your choice.

    2.  Navigate to the directory where you unzipped the contents of `Certificate.zip`.

    3.  To generate a request, enter the following command: `openssl req -new -sha256 -newkey rsa:2048 -nodes -out {\<user>}.req -keyout {\<user>}.key`

        Salesforce B2C Commerce doesn't support client certificates with key length less than 1024 bits. We recommend that you use client certificates with at least a 2048-bit length. _\<user>_ is the user that this key is for. We recommend that _\<user>_ be the same as the corresponding Business Manager user. For example, if the B2C Commerce instance username is `jsmith`, use `jsmith` for the certificate user. Don't use a generic name like `Release Team`.

        The result of this step is similar to the following:

        ```
        Generating a 2048 bit RSA private key
        ....................
        ++++++++++++
        ........
        ++++++++++++
        writing new private key to 'user.key'
        -----
        you're about to be asked to enter information that will be incorporated into your certificate request.
        What you're about to enter is what is called a Distinguished Name or a DN.
        There are quite a few fields but you can leave some blank
        For some fields there will be a default value,
        If you enter '.', the field will be left blank.
        -----
        Country Name (2 letter code) [AU]:
        State or Province Name (full name) [Some-State]:
        Locality Name (city) []:
        Organization Name (company) [Internet Widgits Pty Ltd]:
        Organizational Unit Name (section) []:
        Common Name (YOUR name) []:
        Email Address []:
        Enter the following 'extra' attributes
        to be sent with your certificate request
        A challenge password []:
        An optional company name []:
        ```

    4.  When prompted, provide your location and name information and the email address of the person using the certificate.

        We recommend that you leave the challenge password and optional company name blank. The challenge password isn't used.

        For example:

        ```
        Country Name (2 letter code) [AU]: *US*
        State or Province Name (full name) [Some-State]: `Massachusetts`
        Locality Name (city) []:
        Organization Name (company) [Internet Widgits Pty Ltd]: `B2C Commerce`
        Organizational Unit Name (section) []: `Customer Services`
        Common Name (YOUR name) []: `John Smith`
        Email Address []: `jsmith@salesforce.com`
        Enter the following 'extra' attributes
        to be sent with your certificate request
        A challenge password []:
        An optional company name []:

        ```

    OpenSSL creates files named `{\<user>}.req` and `{\<user>}.key`, in the same directory where the contents of the `Certificate.zip` file are stored.

3.  Sign the certificate request (`{\<user>}.req`) with your certificate.

    1.  Enter the following command at the command prompt: `openssl x509 -CA {\<name>}.crt -CAkey {\<name>}.key -CAserial {\<name>}.srl -req -in {\<user>}.req -out {\<user>}.pem -days {\<days>}`

        - _\<days>_ is the number of days you want this client certificate to be valid.
        - _\<name>_ is the unique identifier provided by Salesforce, as reflected in the file names in the `Certificate.zip` file.
        - _\<user>_ is the user of the client certificate you're signing.
          For example:

        `openssl x509 -CA cert.staging.web.customer.demandware.net_01.crt -CAkey cert.staging.web.customer.demandware.net_01.key -CAserial cert.staging.web.customer.demandware.net.srl -req -in jsmith.req -out jsmith.pem -days 10`

        The result of this step is similar to the following:

        ```
        Signature ok
        subject=/C=XX/ST=XX/L=XX/O=XX/OU=XX/CN=XX/emailAddress=user@co.com
        Getting CA Private Key
        Enter pass phrase for name.key:
        ```

    2.  Enter the passphrase contained in `{\<name>}.txt` in the `Certificate.zip` file to sign the certificate.

4.  Export the certificate and client information to pkcs12 format.

    1.  Enter the following command: `openssl pkcs12 -export -in {\<user>}.pem -inkey {\<user>}.key -certfile {\<name>}.crt -name "{\<user>}" -out {\<user>}.p12`

        - _\<name>_ is the unique identifier provided by Salesforce.
        - _\<user>_ is the user of the client certificate you're signing.
          For example:

        `openssl pkcs12 -export -in jsmith.pem -inkey jsmith.key -certfile cert.staging.web.customer.demandware.net_01.crt -name "jsmith" -out jsmith.p12`

        The system prompts for an export password for the file.

    2.  Specify an export password.

        Provide the export password to the person who uses the certificate.

        The system creates files named `{\<user>}.pem` and `{\<user>}.p12` in the same directory where the contents of the `Certificate.zip` file are stored. Use the `{\<user>}.p12` file to connect to a staging instance with UX Studio, as described in the next step. Use other WebDAV clients such as the Windows built-in WebDAV client, or third-party tools such as Cyberduck.

5.  To connect to a staging instance with UX Studio, create a server connection.

    1.  Open UX Studio and click **File** > **New** > **Digital Server Connection**.

    2.  Enter the new instance URL as `cert.staging.{\<realm>}.{\<customer>}.demandware.net`.

    3.  Click the **Use Certificate Authentication** check box.

    4.  Browse to the `{\<user>}.p12` file and click **Select**.

    5.  Enter the export password for the `{\<user>}.p12` file.

    6.  Click **Finish**.

        If there is a proxy server between UX Studio and your instance, test your connection. If you can't connect to your staging instance, install the certificate on the proxy server. See your proxy server documentation for more information on uploading certificates.

    7.  If you have to extract the certificate from the pkcs12 file before uploading it to the proxy server, enter `openssl pkcs12 -in {\<user>}.p12 -clcerts -out {\<user>}.cer`

        - _\<user>_ is the user of the client certificate.
          For example:

        ```
        openssl pkcs12 -in jsmith.p12 -clcerts -out jsmith.cer
        ```

        OpenSSL prompts you for the password on the pks12 file.

## Generate, Sign, and Use Client Certificates for Secure Code Uploads (Hyperforce)

The following procedure only applies to Hyperforce B2C Commerce environments. It uses a customer-generated CA certificate and the standard staging hostname. If your realm uses the legacy Salesforce-provided `Certificate.zip` and the `cert.staging.*` hostname, use the procedure in [Generate, Sign, and Use Client Certificates for Secure Code Uploads](#generate-sign-and-use-client-certificates-for-secure-code-uploads) instead.

Two-factor authentication to upload code securely to the staging instance requires a username and password or authentication token as one factor and a client certificate as the second factor. In Hyperforce, you generate your own CA (Certificate Authority) certificate, upload it to eCDN, then sign client certificates with that CA. You can generate multiple client certificates with different expiration dates.

**note:** Hyperforce changes two-factor code upload because code uploads use the standard Business Manager staging hostname, for example, `staging-<realm>-<customer>.demandware.net` or your realm-specific hostname. There's no separate hostname for code uploads. The legacy `cert.staging.<realm>.<customer>.demandware.net` pattern is deactivated for Hyperforce. Regular Business Manager login doesn't require a client certificate, and the client certificate is only required for **code uploads** (and related WebDAV operations). Salesforce doesn't receive or store your CA bundle—you generate and register it with eCDN yourself. Initial upload and **rotation** of the CA are self-service. The CA certificate bundle has a maximum validity of 365 days.

Before and after migration: Until your realm has migrated to Hyperforce, continue to use existing client certificates with the legacy `cert.staging` hostname if applicable. After migration, generate new client certificates signed by your uploaded CA and use the standard Business Manager hostname.

### 1. Generate your CA Certificate and Private Key

You must create a self-signed CA certificate bundle yourself. Salesforce does not provide a `Certificate.zip` for Hyperforce. The platform accepts client certificates signed by a CA that you upload to eCDN.

1.  If you're using Windows, install OpenSSL on your machine. On macOS or Unix, OpenSSL is typically provided by the operating system.

    - Windows: Download from [Win32 OpenSSL](http://www.slproweb.com/products/Win32OpenSSL.html) and accept the default installation (for example, `C:\OpenSSL`).

2.  Set a host identifier and generate the CA certificate and private key. A common choice is to align `${CERT_HOST}` with your staging hostname, replacing `<realm>` and `<customer>` with your values:

    ```bash
    CERT_HOST=staging-<realm>-<customer>.demandware.net
    openssl req -new -newkey rsa:2048 -sha256 -days 365 -x509 -nodes -keyout ${CERT_HOST}.key -out ${CERT_HOST}.crt
    ```

    When prompted, enter the Distinguished Name (DN) details for your CA. For **Common Name**, use the same value as `${CERT_HOST}` (for example, `staging-realm-customer.demandware.net`). Leave the challenge password and optional company name blank if you don't need them.

    This produces:

    - `${CERT_HOST}.key` — CA private key (keep this secure).
    - `${CERT_HOST}.crt` — CA certificate (you will upload this to eCDN along with the key).

    B2C Commerce doesn't support client certificates with key length less than 1024 bits. Use at least 2048-bit keys for the CA and for client certificates. The CA certificate can't exceed **365 days** validity.

### 2. Upload the CA Certificate to eCDN

Upload your self-generated CA certificate and private key to eCDN so the platform will accept client certificates signed by your CA.

**Option 1 — Business Manager**

1.  Log in to Business Manager on your **staging** instance.
2.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and go to **Administration** > **Site Development** > **Code Upload Certificate** (tab).
3.  Click **Add Certificate**. Enter a **Certificate Name** (for your own organization), then paste the **Certificate** and **Private Key** contents from the `.crt` and `.key` files you generated, and save.

After you save, eCDN is configured to accept client certificates signed by this CA.

**(Optional) Remove unused or expired CAs:** Multiple CA certificates can be active at the same time. You can delete unused, expired, or compromised CA certificates from the same **Code Upload Certificate** page.

![Code Upload Certificate in Site Development](https://developer.salesforce.com/media/b2c-commerce/b2c_code_deployment_hyperforce_add_certificate.png)
![Uploaded Code Deployment Certificate in Site Development](https://developer.salesforce.com/media/b2c-commerce/b2c_code_deployment_hyperforce_upload_certificate.png)

**Option 2 — CDN API**

Use the Commerce CDN API to upload, list, and delete code-upload CA certificates programmatically. You need an API client with the correct OAuth scopes and an access token for the **Authorization** header. You can send requests with `curl`, Postman, or another HTTP client.

#### Format the Certificate and Private Key for the API Request Body

The CDN API expects the certificate and private key as **single-line strings** in JSON, with **literal** `\n` characters where line breaks were in the PEM file.

From a shell (example using Perl):

```bash
cat ${CERT_HOST}.crt | perl -pe 's/\n/\\n/g'
cat ${CERT_HOST}.key | perl -pe 's/\n/\\n/g'
```

Or use a text editor that supports regular expressions (for example, Sublime Text):

1. Open the `.crt` file.
2. Open **Find** → **Replace**.
3. Enable **Regular expression** mode.
4. **Find:** `\n` — **Replace:** `\\n`
5. Click **Replace All**, then save. Repeat for the `.key` file.

Use the reformatted strings as the `certificate` and `privateKey` values in the JSON body (keep `-----BEGIN CERTIFICATE-----` / `-----END CERTIFICATE-----` and `-----BEGIN PRIVATE KEY-----` / `-----END PRIVATE KEY-----` boundaries as required by the API).

#### Obtain an Access Token

Follow [Authorization for SCAPI Admin APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html) to authenticate your API client. The OAuth scope required for CDN API calls that manage code-upload certificates includes **`sfcc.cdn-zones.rw`**.

Reference example (client credentials)—replace `<api_client_id>`, `<client_secret>`, and `<realm>` with your values:

```bash
curl "https://account.demandware.com/dwsso/oauth2/access_token" \
  --request POST \
  --user "<api_client_id>:<client_secret>" \
  --header "Content-Type: application/x-www-form-urlencoded" \
  --data "grant_type=client_credentials" \
  --data-urlencode "scope=SALESFORCE_COMMERCE_API:<realm>_stg sfcc.cdn-zones.rw"
```

#### Upload the CA Certificate (Create)

Replace `<shortcode>`, `<realmid>`, and the bearer token with your values. Replace `certificate` and `privateKey` with the reformatted strings from the previous step.

```bash
curl --location "https://<shortcode>.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_<realmid>_stg/mtls/code-upload-certificates" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <access_token>" \
  --data '{
    "name": "client ca for code upload",
    "certificate": "-----BEGIN CERTIFICATE-----\n<certificate_pem_with_literal_newlines>\n-----END CERTIFICATE-----",
    "privateKey": "-----BEGIN PRIVATE KEY-----\n<private_key_pem_with_literal_newlines>\n-----END PRIVATE KEY-----"
}'
```

#### List Code Upload Certificates

Use a **GET** request to retrieve existing certificates (including `mtlsCertificateId` values for deletes):

```bash
curl --location "https://<shortcode>.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_<realmid>_stg/mtls/code-upload-certificates" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <access_token>"
```

#### Delete a Code Upload Certificate

Use the `mtlsCertificateId` from the list response. Example:

```bash
curl --location --request DELETE "https://<shortcode>.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_<realmid>_stg/mtls/code-upload-certificates/<mtlsCertificateId>" \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <access_token>"
```

#### CDN API Troubleshooting

- 401 Unauthorized or 403 Forbidden: Confirm the API client default and allowed scopes. Default scopes often include values such as `mail`, `roles`, `tenantFilter`, `profile`, and `openId`. Allowed scopes must include `sfcc.cdn-zones` and `sfcc.cdn-zones.rw`. Verify the client ID, secret, and token request.
- Certificate can't be parsed: Recheck PEM-to-JSON formatting (literal `\n` only). Confirm the certificate and private key are a matching pair using a certificate/key matcher tool in **original** PEM file form (not the JSON-escaped form)—for example, [SSL Checker matcher](https://www.sslchecker.com/matcher).

### 3. Create a client certificate request

Create one client certificate **per user** who uploads code; each can be signed with the same CA.

1.  Navigate to a working directory (for example, the same folder as your CA files, or a dedicated directory for client certs).

2.  Generate a client certificate request and private key. Use `<user>` as the Business Manager username (for example, `jsmith`). You can set `USER=<bm_username>` in your shell and use `${USER}` in place of `<user>` in the file names as shown in this example. Run:

    ```bash
    openssl req -new -sha256 -newkey rsa:2048 -nodes -out <user>.req -keyout <user>.key
    ```

    When prompted, enter location, name, and email. We recommend leaving the challenge password and optional company name blank. OpenSSL creates `<user>.req` and `<user>.key`.

### 4. Sign the Client Certificate with Your CA

Sign the client request using your CA certificate and key (the same `${CERT_HOST}` used in step 1). OpenSSL will create or update a serial file (for example, `${CERT_HOST}.srl`) when you sign. Run:

```bash
openssl x509 -CA ${CERT_HOST}.crt -CAkey ${CERT_HOST}.key -CAcreateserial -req -in <user>.req -out <user>.pem -days <days>
```

- _\<days>_ is the number of days the client certificate is valid.
- If you already have a serial file, you can use `-CAserial ${CERT_HOST}.srl` instead of `-CAcreateserial`.

Example (CA named `mycompany-ca`, user `jsmith`, valid 365 days):

```bash
openssl x509 -CA mycompany-ca.crt -CAkey mycompany-ca.key -CAcreateserial -req -in jsmith.req -out jsmith.pem -days 365
```

If your CA key was created with a passphrase, OpenSSL will prompt for it.

### 5. Export the Signed Certificate to PKCS#12 (.p12)

Export the signed client certificate and key to a `.p12` file for use with UX Studio or other WebDAV clients.

**note:** You must include the `-legacy` flag so that newer versions of OpenSSL produce a `.p12` file that can be imported into Mac keychains and other tools.

```bash
openssl pkcs12 -export -legacy -in <user>.pem -inkey <user>.key -certfile ${CERT_HOST}.crt -name "<user>" -out <user>.p12
```

Example:

```bash
openssl pkcs12 -export -legacy -in jsmith.pem -inkey jsmith.key -certfile mycompany-ca.crt -name "jsmith" -out jsmith.p12
```

Specify an export password when prompted and provide it to the person who will use the certificate. You can use the `<user>.p12` file to connect to your staging instance with UX Studio or other WebDAV clients (for example, Cyberduck).

### 6. Connect to the Staging Instance

Use the standard Business Manager staging hostname for your realm, for example, `staging-na01-<customer>.demandware.net`. Don't use the legacy `cert.staging.<realm>.<customer>.demandware.net` hostname. That hostname is deactivated for Hyperforce.

1.  Open UX Studio and click **File** > **New** > **Digital Server Connection**.
2.  Enter the instance URL using your standard staging hostname (for example, `https://staging-na01-<customer>.demandware.net`).
3.  Select **Use Certificate Authentication** and browse to the `<user>.p12` file.
4.  Enter the export password for the `.p12` file and click **Finish**.

If a proxy sits between UX Studio and your instance, you may need to install the client certificate on the proxy. To extract the certificate from the `.p12` file for proxy or other use:

```bash
openssl pkcs12 -in <user>.p12 -clcerts -out <user>.cer
```

OpenSSL will prompt for the `.p12` export password.

### 7. Rotate or Renew the CA Certificate

The CA certificate bundle is limited to a maximum of one year (365 days). Before it expires, generate and upload a new CA so code uploads aren't interrupted. Follow the same procedure if the CA private key or any client certificate signed by it may have been compromised.

1.  Generate a new self-signed CA (new `${CERT_HOST}` or new files) and upload it using Business Manager or the CDN API, following **Upload the CA certificate to eCDN** earlier in this topic.
2.  Overlap is supported: Multiple CA bundles can be active at the same time. Keep the old CA active while you issue new client certificates signed by the new CA and confirm code uploads work with the standard staging hostname.
3.  Re-sign users: Each user needs a new `.p12` signed by the new CA. Repeat **Create a client certificate request**, **Sign the client certificate with your CA**, and **Export the signed certificate to PKCS#12 (.p12)** using the new `${CERT_HOST}.crt` and `.key`.
4.  After all users have switched and you have validated uploads, remove the old CA on the **Code Upload Certificate** page in Business Manager, or call the CDN API `DELETE` endpoint with the old certificate's `mtlsCertificateId`.

## Collaborative Development and Deployment

The Salesforce B2C Commerce architecture supports multiple Sandbox instances where individual developers can work on discrete portions of an application, making efficient use of resources. At release time, developers file their changes back into a source control system for consolidation and testing.

Eclipse comes with a built-in client for the Concurrent Versions System (CVS). Use another system, such as Subversion (SVN) for your code repository. Many code repository/version control systems use a branch model to support multiple courses of work that are somewhat isolated from each other, yet still highly interdependent. This model supports individuals working on a team project, sharing their work with others as changes are made, and accessing the work of others as the project evolves. As team members produce new work, they share their work by committing their changes to the branch. Similarly, when they want to get the latest available work, they update their local workspaces to the changes on the branch. Thus the branch is constantly changing, moving forward as team members submit new work.

As a B2C Commerce development team member, it is important that you implement both a code repository/version control system and a versioning plan that follows a standard process. This process includes deploying/replicating code from the developer's sandbox instance to various other instances for integration and testing, and final deployment to Production.

## Software Deployment Stages

The software deployment stages for B2C Commerce development include Sandbox, Build and Merge, Staging, Development, and Production.

The following table describes the software deployment stages :

| Instance    | Description                                                                                                                                                                                                                                     | Considerations                                                                                                                                                                                                                                             |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sandbox     | Each development team gets one sandbox per developer and one sandbox to be used as a Build/Merge instance.                                                                                                                                      | Each developer is responsible for their own sandbox, where they build code, metadata, custom objects.                                                                                                                                                      |
| Build/Merge | As a project progresses and interval version points are reached, developers merge their code/data on a Build/Merge instance, where internal QA is done.                                                                                         | Designate one of your sandbox instances as the Build/Merge instance, specifically for testing major releases. This means that of the three sandbox instances provided for in a subscription, only two can be used by individual developers.                |
| Staging     | As development continues, builds are moved from the Build/Merge instance to the Staging instance, where they are replicated to the Development instance for internal/external QA.                                                               | Major releases _can't_ be tested on the Staging, because they can include incompatible data definitions. Therefore, data replication _can't_ be performed to the Production instance during the test phase.                                                |
| Development | Some customers use the Development instance to test the data and code replication process before replicating to Production. Others use the Development instance as a secondary Staging instance, where another version is prepared in parallel. | When new code versions include changes to object or preference definitions or introduce new sites or catalogs, they _can't_ be created and tested on a Development instance. This disqualifies the Development instance for the testing of major releases. |
| Production  | When testing is complete, the release is pushed to the Production instance.                                                                                                                                                                     | Having the same version on Development as on Production lets Support and Solution Support Engineers use the Development version for testing if problems occur on Production.                                                                               |

This process is repeated as the development cycle continues. The development team must determine (based on the number and severity of bugs outstanding):

- When an internal build is ready to be deployed to the Build/Merge instance.
- When the build is ready to be pushed to Staging for replication.
- When the build is ready for Production.
