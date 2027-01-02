---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 480a12aaa3c78aa176daa74e97330485a5e9585ef05917626510950cefc2c605
title: Considerations for Installing Data Loader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/installing-the-data-loader.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/installing-the-data-loader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55f36425854f563c63d014ce30f10d22bf2905115b5c3b6018cdc5e386628865
products:
  - Salesforce Platform
---

# Considerations for Installing Data Loader

Before you download and install Data Loader, understand the installation and login considerations. Each release of Data Loader has its own list of supported operating systems and hardware requirements.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      User Permissions Needed
    </th>
    <th>
       
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      To use Data Loader:
    </td>
    <td>
      API Enabled
      <p>
        AND
      </p>
      <p>
        The appropriate user permission for the operation you’re doing, for example, Create on accounts to insert new accounts
      </p>
      <p>
        AND
      </p>
      <p>
        Bulk API Hard Delete (only if you configure Data Loader to use Bulk API to hard-delete records)
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## System Requirements for Windows

The Data Loader .zip file is code-signed by a trusted public certificate authority. Verify the file by using a tool like `jarsigner`. See [Salesforce Data Loader](https://developer.salesforce.com/tools/data-loader) and the Salesforce Release Notes for the most current information.

**note:** Salesforce no longer bundles Java with the Data Loader for Windows installer. Download and install Java Runtime Environment (JRE) on your Windows computer.

## System Requirements for macOS

See [Salesforce Data Loader](https://developer.salesforce.com/tools/data-loader) and the Salesforce Release Notes for the most current information.

## Installation Considerations

Over time, several versions of the Data Loader client application have been available for download. Some earlier versions were called “AppExchange Data Loader” or “Sforce Data Loader.” You can run different versions at the same time on one computer. However, don’t install more than one copy of the same version. If you’ve installed the latest version and want to install it again, first remove the version on your computer.

As of Data Loader v56.0.0, if the latest version of Data Loader isn’t compatible with your org's current API version, your installed version of Data Loader automatically attempts to use the previous API version to resolve compatibility with your org. For example, if your org doesn’t support API v56.0, Data Loader v56.0.0 tries making requests with API v55.0.

Download Data Loader from the [Tools section of the Salesforce Developer website](https://developer.salesforce.com/tools/data-loader).

**note:** Install Java Runtime Environment (JRE) version 17 or later, before installing Data Loader.

**tip:** If you experience login issues in the command-line interface after upgrading Data Loader, try encrypting your password again to solve the problem.

**note:** The Data Loader command-line interface is supported for Windows only.

To change the source code, download the open-source version of Data Loader from [https://github.com/forcedotcom/dataloader](https://github.com/forcedotcom/dataloader).

## Login Considerations

-   When using Data Loader from the command line or UI, you can log using either OAuth 2.0 Web Server Flow (Data Loader version v64.0.1 and later) or password authentication. See [OAuth Authentication](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_authenticate.htm) for more information.
-   If your organization restricts IP addresses, logins from untrusted IPs are blocked until they’re activated. Salesforce automatically sends you an activation email that you can use to log in. The email contains a security token that you add to the end of your password. For example, if your password is `mypassword`, and your security token is `XXXXXXXXXX`, you must enter `mypasswordXXXXXXXXXX` to log in.
-   Salesforce Communities users always log in using OAuth 2.0 Web Server Flow (Data Loader v64.1.0 and later). To enable OAuth for Digital Experiences, modify the config.properties.


    -   Change the portion in bold in the following line to the login URL of the site. Don’t add a forward slash (/) to the end of the line.

        ```nolang
        sfdc.oauth.Production.server=​https\://login.salesforce.com
        ```

        For example:

        ```nolang
        sfdc.oauth.Production.server=​https\://MyDomainName.my.site.com/test
        ```

    -   Change the portion in bold in the following line to the hostname of the site.

        ```nolang
        sfdc.oauth.Production.redirecturi=​https\://login.salesforce.com/services/oauth2/success
        ```

        For example:

        ```nolang
        sfdc.oauth.Production.redirecturi=​https\:/MyDomainName.my.site.com/services/oauth2/success
        ```

    The config.properties file is in the configs default configuration directory, which is installed in these locations.

    -   macOS: /Users/{userName}/dataloader/_version_/configs
    -   Windows: C:\Users\{userName}\dataloader\_version_\configs
-   The production and test authentication endpoints default to [login.salesforce.com](https://login.salesforce.com) and [test.salesforce.com](https://test.salesforce.com). Salesforce recommends changing these to the My Domain URLs of your orgs. For more information on setting up a My Domain URL, refer to the [My Domain documentation](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&type=5).

