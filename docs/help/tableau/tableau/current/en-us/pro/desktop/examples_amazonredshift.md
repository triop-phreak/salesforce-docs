---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cb3010bb22d3f035783f9d1e532600d6b119bedec80ccf70fa8ada1cabad26f
title: Amazon Redshift
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d61fa433e39629e553aca4124b9976e822f362922a233270679bddb91fe5eb10
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Skip to main content](#main-content)

# Amazon Redshift

Connect Tableau to an Amazon Redshift database and set up the data source to analyze that data in a workbook.

For instructions on setting up OAuth with Amazon Redshift, see Set Up Amazon Redshift IAM OAuth in the [Tableau Server documentation](https://help.tableau.com/current/server/en-us/config_oauth_redshift_iam.htm) or the [Tableau Cloud documentation](https://help.tableau.com/current/online/en-us/config_oauth_redshift_iam.htm). For more information on using Identity Center for authorization, see [Set Up Amazon Redshift IAM Identity Center OAuth](https://help.tableau.com/current/server/en-us/config_oauth_redshift_iam_idc.htm).

## Before you begin

Before you begin, gather this connection information:

- The name of the server and the port number that hosts the database you want to connect to
- The database name
- The authentication method:
    
    - Username and Password
    - OAuth using [IAM](https://help.tableau.com/current/server/en-us/config_oauth_redshift_iam.htm) Federation Type
        - OAuth Provider must be installed first
        - IAM Role
    
    - OAuth using [IAM IDC](https://help.tableau.com/current/server/en-us/config_oauth_redshift_iam_idc.htm) Federation Type
        - OAuth Provider must be installed first
        - IDC Namespace (optional)
- Whether the server requires SSL.
- (Optional) An initial SQL statement to run every time Tableau connects.

### Driver required

This connector requires a driver to talk to the database. If the driver is not installed on your computer, Tableau displays a message in the connection dialog box with a link to the [Driver Download](https://www.tableau.com/support/drivers) page where you can find driver links and installation instructions.

## Make the connection to Redshift

1. On the Connect page, under To a Server, select Amazon Redshift.
2. Enter the name of the server that hosts the database, the port number, and the name of the database you want to connect to.
3. For Authentication, select either Username and Password or OAuth as your authentication type, and then complete the authentication fields necessary for your selection.
    - **Username and Password**: Enter the username and optional password.
    - OAuth:
        - In the Federation Type field, select either IAM Role or Identity Center.
            - For IAM Role, enter the optional AWS Role ARN and select if you will be using Group Federation.
            
            **Note:** The AWS Role ARN is required if you are using the default authentication plugins.
            
            - For Identity Center, enter the Identity Center Namespace.
        - Select the preconfigured OAuth Provider you will be using.
4. (Optional) Select the Show Other Databases check box to enable the ability to browse other databases while remaining connected to your initial database. It can be used to connect to external databases, including datashares.
    
    **Note:** This option was added in 2025.2 and requires the Redshift ODBC 2.x driver.
5. Select the Require SSL check box when connecting to an SSL server.
6. (Optional) Select Initial SQL to specify a SQL command to run at the beginning of every connection, such as when you open the workbook, refresh an extract, sign in to Tableau Server, or publish to Tableau Server. For more information, see [Run Initial SQL](https://help.tableau.com/current/pro/desktop/en-us/connect_basic_initialsql.htm).
7. (Optional) In Tableau Desktop or Tableau Prep Builder, select the **Advanced** tab to enter custom driver parameters as needed to modify the connection. On Tableau Cloud and Tableau Server, the **Custom Driver Parameters** field isn't available by default. If you need it, contact Tableau Support.
8. Click Sign In to begin connecting.

If Tableau can't make the connection, verify that your credentials are correct. If you still can't connect, your computer is having trouble locating the server. Contact your network administrator or database administrator for more assistance.

## Set up the data source

On the Data Source page, do the following:

1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
2. From the Schema dropdown list, select a schema or use the text box to search for a schema by name.
3. Under Table, select a table or use the text box to search for a table by name.
4. Drag the table to the canvas, and then select the sheet tab to start your analysis.
    
    Use custom SQL to connect to a specific query rather than the entire data source. For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

### Customize the connection using driver parameters

There are times when you might want to modify the connection made with the Amazon Redshift connector. In Tableau Desktop and Tableau Prep Builder, you can do this by appending driver parameters to the connection string in the **Custom Driver Parameters** text box on the **Advanced** tab. On Tableau Cloud and Tableau Server, the **Custom Driver Parameters** text box isn't available by default. If you need it, contact Tableau Support.

**Note:** You can’t change the driver parameters that Tableau generates; you can only append parameters.

In this example, agarcia enters parameters that enable federated authentication using IDP:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

In this example, you limit the number of rows fetched to 1000:

Fetch=1000;

For details about driver parameters, see [ODBC Driver Configuration Options](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) on the Amazon AWS website.

## Sign in on a Mac

If you use Tableau Desktop on a Mac, when you enter the server name to connect, use a fully qualified domain name, such as `mydb.test.ourdomain.lan`, instead of a relative domain name, such as `mydb` or `mydb.test`.

Alternatively, you can add the domain to the list of Search Domains for the Mac computer so that when you connect, you need to provide only the server name. To update the list of Search Domains on macOS 13 and later, go to **System Settings** > **Network**, select the network service you use, click **Details**, and then select **DNS**.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [Optimizing Your Amazon Redshift and Tableau Software Deployment for Better Performance](https://www.tableau.com/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau whitepaper (registration or sign-in required)
- [Explore Big Data Analytics with Amazon Redshift](https://www.tableau.com/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau on-demand webinar (registration or sign-in required)