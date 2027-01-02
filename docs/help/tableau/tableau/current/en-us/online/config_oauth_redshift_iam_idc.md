---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 950f0a5e5f267733153271c06a28c8cad4dc90722db92f8764e115078468b4ed
title: Set Up Amazon Redshift IAM Identity Center OAuth
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/config_oauth_redshift_iam_idc.md
canonical_url: https://help.tableau.com/current/online/en-us/config_oauth_redshift_iam_idc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fdcf73eb9f44a7dcf59b9480b02bee2e1ff291ed6fd8c153f99d8056e50a03a
description: Set up Amazon Redshift IAM Identity Center OAuth federation, with driver setup and troubleshooting.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Set Up Amazon Redshift IAM Identity Center OAuth

These instructions are for the newer AWS IAM IDC service. For original IAM integration see [Set Up Amazon Redshift IAM OAuth](https://help.tableau.com/current/online/en-us/config_oauth_redshift_iam.htm).

Depending on the identity provider, there are different steps needed to configure the integration. This is a high-level overview. Tableau cannot provide detailed instructions for how to configure AWS or the IDP, but this is the general approach.

For some detailed examples of implementing authentication with Redshift, see "[Integrate Tableau and Okta with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-okta-with-amazon-redshift-using-aws-iam-identity-center/)" and "[Integrate Tableau and Microsoft Entra ID with Amazon Redshift using AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-microsoft-entra-id-with-amazon-redshift-using-aws-iam-identity-center/)".

**Note**: Single use refresh tokens (sometimes called rolling refresh tokens or refresh token rotation) are not supported for OAuth connections using Tableau Bridge to Tableau Cloud. Support for these tokens are planned for a future release.

## Step 1: Configure the IDP

1. Create OAuth clients on the IDP for Tableau Desktop and Tableau Server or Tableau Cloud. The Desktop client should enable `PKCE` and use `http://localhost` redirects.
2. Add any required custom claims to use for authorization to roles.
3. Create the Tableau OAuth config files. See documentation on [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentation on GitHub for creating Tableau OAuth config files."), and [examples](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Examples on GitHub for creating Tableau OAuth config files."). We welcome examples for other IDPs.
    
    1. Be sure to prefix the Tableau OAuth config IDs with "`custom_`".
        
        **Note:** Oauth config IDs have a maximum limit of 36 characters. IDs longer than this may not generate an error, but will not work.
    2. If your IDP supports dynamic localhost port then disable `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. If it does not, make sure to add several localhost callback URLs to the allowlist in the config file and on the IDP.
4. Install the new Tableau OAuth configuration files in the `OAuthConfigs` folder associated with each application on desktop hosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge), and on each Tableau Server and Tableau Cloud site that will be using OAuth.

## Step 2: Configure IDP and Roles on AWS

See your AWS documentation for information on doing this.

## Step 3: Connect to Redshift

1. Connect to Redshift.
2. Select OAuth for Authentication.
3. Select Identity Center for Federation Type.
4. (Optional) Specify the Identity Center Namespace if necessary.

![](/tableau/current/en-us/online/en-us/Img/redshift_oauth_idc_connect.png "Redshift Connection Dialog")

When correctly configured, you will be redirected to the IDP to authenticate and authorize tokens for Tableau. Tableau will receive an access token and refresh tokens. It will send the access token to the driver for authentication.

## Tokens

By default Redshift OAuth to IAM IDC passes the access token to the driver. For on-premise customers, including those using Tableau Bridge, you may use a TDC file to pass the ID token instead.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ID\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>

For more information about configuring and installing .tdc files, see [Customize and Tune a Connection](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm) and [Using a .tdc File with Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1).

## Okta

If you are using Okta, it's better to use a "custom authorization server" instead of the "org authorization server." The custom authorization servers are more flexible. A custom authorization server is created by default and called "default". The authorization URL should look like this:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/en-us/online/en-us/Img/redshift_oauth_idc_okta_800x332.png)

## Update the driver

For Redshift OAuth using the IAM IDC service, you need to use at least version 2.x of the ODBC driver. Download the latest version of the Redshift ODBC driver found on [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Driver download for Redshift ODBC version 2"). Note that there is no v2 driver yet for OSX.

## Troubleshooting Redshift IAM IDC OAuth

The best way to diagnose errors is to remove Tableau from the picture. You can instead test using the driver manager or a similar tool. This is just for troubleshooting - you shouldn't use a DSN or the "Other ODBC" connector for regular usage of this feature. To help ensure a valid test, the parameters should be the same as shown below, except for the cluster information, database, token, and namespace.

If you see an error message about invalid/expired token coming from the driver on the first connection (it will have a SQLState error code like \[28000\] or \[08001\] in the error message), then Tableau successfully completed the OAuth flow, and failed in the driver. This means there is a misconfiguration on either the AWS side or the IDP side. There may also be permissions or authorization errors returned from the driver, which is also out of Tableau's control.

Before you begin testing, you first need to get an access token (the default for IAM IDC) or refresh token (if customized) to send to the driver.

Here is an example with Okta. Almost all IDPs have a way to do this which is quite similar. Note that to use this flow you need to have enabled resource owner password grant type. Substitute the IDP URL, client secret, client ID, username, and password.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Once you have the token, you can use a DSN to test. For Windows, you can use the ODBC driver manager. On Linux you can use the isql command line tool that is included with Tableau Server in the customer-bin folder.

Tableau recommends you do not use other plugins to test, because they may not work in a server environment. They either use a fixed AWS profile, or require direct access to a browser.

Below is an example of using the ODBC driver manager on Windows.

![](/tableau/current/en-us/online/en-us/Img/redshift_oauth_idc_troubleshoot.png)