---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2605249d681ce4253f7a7e91b54f3ae5d419973e28e2119753f4d9702afa372
title: Snowflake
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 812e1c473ebfb6a2ef428349ec0ae2c13672dcc4e450e8f2d2b7325f96b7394b
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Snowflake

This article describes how to connect Tableau to a Snowflake data warehouse and set up the data source.

## Requirements for Key-pair authentication with Snowflake

- To support using Key-pair authentication with Snowflake, you must install an ODBC driver from Snowflake that is version 3.4.0 or newer.
- Key-pair authentication is available for Tableau Desktop, Tableau Prep, and Tableau Cloud starting with version 2024.3, and in Tableau Server in version 2025.1.
- Your saved credentials must exactly match (including Role) in order for the specific-username option to be available when publishing a workbook with an embedded Snowflake OAuth connection to Tableau Server. If you develop a workbook with a connection that includes a role, but the saved credentials on Tableau Server do not include the role, the specific-username option will not be available.
- Publishing and editing workbooks and data sources with Snowflake key-pair authentication is not supported in web authoring. You must use Tableau Desktop to create and edit the workbooks or data sources, which can then be published to your site.

**Note:** Snowflake retired the use of single-factor authentication (Username and Password) as of May 2025.  
\- More information can be found here: [Snowflake requiring MFA ahead of schedule](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "link to Snowflake user docs on MFA").  
\- Review this Tableau Knowledge Base article to take action and ensure your Snowflake connections in Tableau are uninterrupted: [Snowflake Deprecation of Single-Factor Authentication](https://help.salesforce.com/s/articleView?id=004810953&type=1 "link to Knowledge Base article ")

**Important:** In certain scenarios, the following error may display:  
\[Snowflake\]\[Support\] (40470) Conversion error at column... numeric value out of range. Error Code: A3E43C3B  
\- Review this Tableau Knowledge Base article to take action and ensure your Snowflake connections in Tableau are uninterrupted: [Snowflake Deprecation of Single-Factor Authentication](https://help.salesforce.com/s/articleView?id=004810953&type=1 "link to Knowledge Base article ")

## Before you begin

Before you begin, gather this connection information:

- Name of the server name that you want to connect to
- Authentication method:
    
    - **OAuth**: Use this method if you want to enable federation from an IdP.
    - **OAuth Client Credentials**: Use a client ID and secret to enable machine-to-machine type use cases. For more information about Snowflake client credentials see [Configure External OAuth for Snowflake: Client Credentials Flow](https://help.tableau.com/current/pro/desktop/en-us/config_oauth_snowflake_client_creds.htm). **Note:** This option was added in 2026.2.
    - **Username and Password**: Use this method if you want to store user credentials in Snowflake.
    - **Okta Username and Password**: Use this method if you plan on using Okta to manage your authentication.
    - Key-pair authentication: Use public and private key-pair credentials for a stronger security connection.
    - Programmatic Access Token: Use a Snowflake programmatic access token in place of a password. The connection dialog has no separate option for it. Select **Username** and **Password** and enter the token in the **Password** field. By default, Snowflake requires the user to be subject to a [network policy](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#network-policy-requirements) to use a programmatic access token. See Snowflake's [Prerequisites](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Snowflake prerequisites for using programmatic access tokens for authentication") to verify the Snowflake account you are using meets all documented requirements to use Programmatic Access Tokens. For more information on how to create a Snowflake Programmatic Access Token, see [Generating a programmatic access token](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Creating a programatic access token in Snowflake"). If a network policy blocks the connection, see [Error: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED](#Error:).

- Sign-in credentials needed for the authentication method you choose.
    
    **Note**: If you are using Key-pair authentication, you need to use OpenSSL version 3.x or newer to create the keys.
- (Optional) Initial SQL statement to run every time Tableau connects.
- (Optional) Any custom driver parameters or a new Default VARCHAR size to use with this connection.

**Note**: To use Tableau Cloud or Tableau Server with Key-pair authentication, you must also save credentials in Tableau Cloud or Tableau Server before you can publish workbooks for sharing. For more information, see [Configure Tableau for Snowflake Key-pair Authentication](https://help.tableau.com/current/pro/desktop/en-us/snowflake_key_pair_auth.htm).

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

**Note:** To support using Key-pair authentication with Snowflake, you must install an ODBC driver from Snowflake that is version 3.4.0 or newer.

## Make the connection and set up the data source

After you select Snowflake as your connection, a dialog displays with three tabs. Use the General tab to select the **Server**, **Warehouse**, and **Authentication** type. You can use the Initial SQL tab to optionally run a SQL command at the beginning of every connection. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm). Lastly, you can use the Advanced tab to optionally add custom driver parameters and a default VARCHAR size.

For information about how to configure OAuth for connections between Tableau and Snowflake, see [Configure OAuth for Snowflake Connections](https://help.tableau.com/current/pro/desktop/en-us/snowflake_oauth.htm) and [External OAuth for Snowflake](https://help.tableau.com/current/pro/desktop/en-us/snowflake_oauth_idp.htm).

### Connect Tableau to your data

1. On the Connect screen, under To a Server, select More, and then select Snowflake.
2. On the General tab, enter the name of the server that you want to connect to.
3. (Optional) Enter the Role and Warehouse.
4. Select the Authentication method you'll use: Sign in using OAuth, Username and Password, Okta Username and Password, Sign in using Key-pair, or **OAuth Client Credentials**.
5. (Optional) Select Initial SQL if you want to run a SQL command at the beginning of every connection. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
6. (Optional) For Tableau Desktop and Server, enter any custom parameters on the Advanced tab you wish to use for this connection. (Not available on Tableau Cloud)
7. Complete the login steps for the selected authentication method:
    - Sign in using OAuth:
        
        1. Click Sign In.
        2. In the Web page that opens, log in to Snowflake by entering your **Username** and **Password** and selecting **Log In**. Alternately, select **Single Sign On** if Snowflake is configured to support SSO.
        3. Click OK to confirm authorization to access your Snowflake data.
    - Sign in using OAuth Client Credentials (this is an option starting with 2026.2):
        
        1. Enter the client ID as the Username and the client secret as the Password.
        2. Enter the OAuth Token Request URL and OAuth Scope (in most cases, these are required).
        3. Click Sign In.
    - Username and Password:
        
        1. Enter the username and optional password.
        2. Click Sign In.
    - Username and Password (using Programmatic Access Token):
        
        1. Enter the username associated with the token and the token string in the Password field.
        2. Click Sign In.
    - Okta Username and Password:
        
        1. Enter the username and optional password.
        2. Enter the optional SAML IdP (The URL for your Okta server).
        3. Click Sign In.
    - Sign in using Key-pair:
        
        1. In Server, enter the Snowflake server address.
        2. Enter the Warehouse and optionally the Role.
        3. In Authentication, select Sign in using Key-pair.
        4. Enter the Username associated with these keys.
        5. In Private key file, browse to the .p8 file containing your private key.
        6. (Optional) Enter the Private key file password if it is protected by one.
8. Next, follow the instructions under Set up the Data Source.

If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.

### Access Token Timeout: Always Validate Access Token TDC

The Snowflake access token expires after 10 minutes. In certain extract refresh processes, new connections are established later in the job when the access token has expired. To address this issue we have added a new capability, which is enabled by default starting in Tableau 2024.2. To enable this capability in older releases you can use the following TDC.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

This TDC can be used with Tableau Desktop or Tableau Server by including it in the Tableau repository datasources folder. For Tableau Cloud, you can use Bridge and configure a custom TDC by connecting through there. For more information, see [Customize and Tune a Connection](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm).

**Note:** Embedded TDCs are not supported with flows.

### Customize the connection using driver parameters

You can modify the connection made with the Snowflake connector by appending driver parameters to the connection string in the Advanced tab.

**Note:** You can’t change the driver parameters that Tableau generates; you can only append parameters.

For example, this syntax specifies a proxy server to use when the `no_proxy` values aren’t met and host names are allowed to bypass the proxy server:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

For another custom driver parameters example, see [Use a proxy for Snowflake](#Use).

You can also enter an alternate size for VARCHAR in the Default VARCHAR size (bytes) field. For more details about using this field and the impacts on performance, see the Snowflake ODBC documentation.

**Note:** If you want customization without embedding it in the data source you can configure parameters in the registry on Windows (only parameters that are marked as "Configuration Parameters" are available). For details about driver parameters, see [ODBC Configuration and Connection Parameters](https://docs.snowflake.com/en/user-guide/odbc-parameters.html) on the Snowflake website.

### Set up the data source

On the data source page, do the following:

1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
2. From the Warehouse dropdown the warehouse or use the text box to search for a warehouse by name.
    
    **Note:** If you leave this blank and don't select a warehouse, Tableau uses your default Snowflake virtual warehouse.
    
    For more information, see [Default virtual warehouses in Snowflake](#Default).
3. From the Database drop-down a database or use the text box to search for a database by name.
4. From the Schema drop-down a schema or use the text box to search for a schema by name.
5. Under Table, select a table or use the text box to search for a table by name.
6. Drag a table to the canvas, and then select the sheet tab to start your analysis.

**Note**: If you are publishing your workbooks when using Key Pair Authentication, make sure you select the proper authentication type in the **Manage Data Sources** section of the **Publish Workbook** window.

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## Default virtual warehouses in Snowflake

When you create a Snowflake data source, you're creating a Snowflake warehouse (for computational resources) and Snowflake databases (for data resource). Both warehouses and databases require permissions to access them. You can use different warehouses to access the same database, depending on the computation power you need, assuming you have permissions for each warehouse and database.

When you create a data source, you have the option to choose a warehouse from a drop-down list. If you leave this blank and don't select a warehouse, Tableau uses your default Snowflake virtual warehouse. If you subsequently publish that data source or workbook, when a user connects, Tableau will use that person's default Snowflake virtual warehouse.

Each user should be assigned a default warehouse so that Tableau can use that one as a default to open a workbook from a Snowflake data source.

## Use a proxy for Snowflake

You can connect from Tableau through a proxy to Snowflake. If you’re using Tableau version 2019.4 or later, you can configure it with the connector dialog by typing the required parameters in the **Advanced** tab.

For example:

`proxy=http://proxyserver.company:80`

For information about the parameters you should use, see the [Snowflake documentation](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Note:** Tableau doesn't use a DSN to connect to Snowflake, so you can ignore the instructions in the Snowflake documentation about using a DSN.

If you’re using version of Tableau before 2019.4, you can configure it by entering the parameters in a TDC file using `odbc-connect-string-extras`.

For example:

Copy

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

For more information, see [Customize Connection String for Native Connectors](https://help.tableau.com/current/pro/desktop/en-us/connect_string_custom.htm).

## Troubleshooting

A good resource is [Best Practices for Using Tableau with Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) on the Snowflake website (registration required).

### Performance and Fetch Size

To get the best performance, especially for extracts, Tableau needs to determine an optimal fetch size. This can be improved by setting limits on variable length fields.

In addition, Tableau continues to add performance improvements with fetch size for Snowflake connections, starting with Tableau Desktop and Tableau Server in 2024.3, and Tableau Cloud starting in 2025.1.

#### Determining the current Fetch size

The fetch size used is logged in the tabprotosrv logs. Tabprotosrv is the driver sandbox process. Here is an example:

ODBCRowsetSource::ODBCRowsetSource: Attempting to set the row fetch size to 4128 rows, with 254 bytes per row

#### Variable Field Length Limits

When using unbounded VARCHAR or VARBINARY fields, the driver will return the field size as 16 MB. This causes Tableau to allocate memory based on the declared maximum length, not the actual data size. As a result Tableau is using a small fetch size to stay within memory limits, which is causing significant performance and memory issues.

There are several ways to address this:

- Add a limit to the column definition on the database, such as VARCHAR(256), or wrap the table in a view which does the same.
- Use the "Default VARCHAR size (bytes)" field on the Advanced tab when connecting to Snowflake in Tableau Desktop. This was renamed from "Max VARCHAR size" in Tableau 2024.3, but it does the same thing. It sets the `default_varchar_size parameter` for the ODBC driver, which will limit the field size returned to Tableau. For more information, see [ODBC configuration and connection parameters](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "external link to Snowflake docs") in the Snowflake documentation.

### Error: \[Snowflake\]\[Support\] (40470) Conversion error at column... numeric value out of range. Error Code: A3E43C3B

This error was added to alert customers when a Snowflake data source has a `NUMERIC` data type field containing a number value that falls outside of the allowable `Number (Whole)` range supported by Tableau.

In Snowflake connections with Tableau, `NUMERIC` data type fields are retrieved as `SQL_C_SBIGINT` fields when `Number (Whole)` is used. The `Number (Whole)` range is from values of `-9,223,372,036,854,775,808` to `9,223,372,036,854,775,807`. `NUMERIC` data types have a maximum precision of 38 digits.

To fix this, change the data type of the problem field(s) from `Number (Whole)` to `Number (Decimal)` or `String`.

- Work with your database administrator to identify which field might contain a value that is larger than the allowed range.
- Alternatively, modify any `Number (Whole)` data types in your data connection to `Number (Decimal)` or `String` one by one until the error no longer displays.

For information on changing field data types in Tableau, see [Data Types](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles_datatypes.htm "Changing field types in Tableau").

### Error: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

When opening content that connects to Snowflake with an embedded Programmatic Access Token, this error indicates that the client IP address has not been whitelisted.

To fix this, ensure that the client IP include in the error message is added to the Snowflake Whitelist. For more information, see the Snowflake documentation on [using programmatic access tokens for authentication](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network).

## Frequently asked questions

I have an error "This Field XXX Does Not Exist." What do I do?

This error appears when you’re using a calculation field, adding it to the worksheet, and replacing the data source with the Snowflake data (CustomSQL).

Use the **Replace Field References** function to resolve the error. For additional information on replacing field references, see [Replace Field References](https://help.tableau.com/current/pro/desktop/en-us/howto_connect.htm).

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

## Other articles in this section