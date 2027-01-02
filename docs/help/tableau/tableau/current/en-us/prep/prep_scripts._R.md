---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0ee61c85db4aeb5a852db808b02153cb5a2c656bc8d526f829b6c8f33684eaf
title: Use R  (Rserve) scripts in your flow
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_scripts._R.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_scripts._R.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb487f37296e3cd0415eb302b1b69f026b606e22d091138236633b1a124063a3
description: Use R (Rserve) scripts in a Tableau Prep flow.
---
[Skip to main content](#main-content)

# Use R (Rserve) scripts in your flow

**Disclaimer:** This topic includes information about a third-party product. Please note that while we make every effort to keep references to third-party content accurate, the information we provide here might change without notice as R and Rserve changes. For the most up-to-date information, please consult the R and Rserve documentation and support.

R is an open source software programming language and a software environment for statistical computing and graphics. To extend the functionality of Tableau Prep Builder, you can create scripts in R to use in your flow that run through an Rserve server to produce output that you can further work with in your flow.

For example, you might want to add statistical modeling data or forecasting data to the data that you already have in your flow using a script in R, then use the power of Tableau Prep Builder to clean the resulting data set for analysis.

To include R scripts in your flow, you need to configure a connection between Tableau Prep Builder and an Rserve server. Then you can use R scripts to apply supported functions to data from your flow using R expressions. After you enter the configuration details and point Tableau Prep Builder to the file and function that you want to use, data is securely passed to the Rserve server, the expressions are applied, and the results are returned as a table (R data.frame) that you can clean or output as needed.

You can run flows that include script steps in Tableau Server as long as you have configured a connection to your Rserve server. Running flows with script steps in Tableau Cloud, isn't currently supported. To configure Tableau Server, see [Configure Rserve Server for Tableau Server](#server_config).

## Prerequisites

To include R script steps in your flow, install R and configure a connection to an Rserve server.

### Resources

- [Download and Install R](http://cran.wustl.edu/). Download and install the most current version of R for Linux, Mac, or Windows.
- [R Implementation notes](https://community.tableau.com/s/question/0D54T00000G54v3SAB/r-implementation-notes) (community post). Install and configure a connection to R and Rserve for Windows.
- [Install and configure Rserve](http://www.rforge.net/Rserve/doc.html): Instructions for general installation and configuration for all platforms.
    - [Rserve for Windows (release notes)](https://www.rforge.net/Rserve/rserve-win.html): This topic covers limitations when installing Rserve locally on Windows.

### Configure Rserve Server for Tableau Server

Use the following instructions to configure a connection between your Rserve server and Tableau Server.

- **Version 2019.3 and later**: You can run published flows that include script steps in Tableau Server.
- **Version 2020.4.1 and later**: You can create, edit, and run flows that include script steps in Tableau Server.
- **Tableau Cloud**: Creating or running flows with script steps isn't currently supported.

1. Open the TSM command line.
2. Enter the following commands to set the host address, port values, and connect timeout:
    
    `tsm security maestro-rserve-ssl enable --connection-type {maestro-rserve-secure/maestro-rserve} --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`
    
    - Select `{maestro-rserve-secure}` to enable a secure connection or `{maestro-rserve}` to enable an unsecured connection.
    - If you select `{maestro-rserve-secure}`, specify the certificate file `-cf<certificate file path>` in the command line.
    - Specify the `--rserve-connect-timeout-ms <RServe connect timeout>` in milliseconds. For example `--rserve-connect-timeout-ms 900000`.
3. To disable the Rserve connection enter the following command
    
    `tsm security maestro-rserve-ssl disable`

### Additional Rserve configuration (optional)

You can create a file named Rserv.cfg to set default configuration values to customize Rserve and place it in the `/etc/Rserve.conf` installation location. To improve stability with the Rserve server and Tableau Prep Builder, you can add additional values to your Rserve configuration. When you launch Rserve you can refer to this file to apply your configuration options. For example:

- Windows: `Rserve(args="--RS-conf C:\\folder\\Rserv.cfg")`
- MacOS and Linux: `Rserve(args=" --no-save --RS-conf ~/Documents/Rserv.cfg")`

The following example shows some additional options you can include in your `Rserve.conf` configuration file:

\# If your data includes characters other than ASCII, make it explicit that data should be UTF8 encoded.
encoding utf8 
# Disable interactive behavior for Rserve or Tableau Prep Builder will stall when trying to run the script as it waits for an input response.
interactive no

For information about setting up an Rserve.conf file, see the Advanced Rserve configuration section in the [R Implementation notes](https://community.tableau.com/s/question/0D54T00000G54v3SAB/r-implementation-notes) (community post).

## Create your R script

When you create your script, include a function that specifies a data frame as an argument of the function. This will call your data from Tableau Prep Builder. You will also need to return the results in a data frame using supported data types.

For example:

postal\_cluster <- function(df) {      
  out <- kmeans(cbind(df$Latitude, df$Longitude), 3, iter.max=10)
  return(data.frame(Latitude=df$Latitude, Longitude=df$Longitude, Cluster=out$cluster))
 }

The following data types are supported:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>Data type in Tableau Prep Builder</th><th>Data type in&nbsp;R</th></tr><tr><td>String</td><td>Standard UTF-8 string</td></tr><tr><td>Decimal</td><td>Double</td></tr><tr><td>Int</td><td>Integer</td></tr><tr><td>Bool</td><td>Logical</td></tr><tr><td>Date</td><td>String in ISO_DATE format “YYYY-MM-DD” with optional zone offset. For example, “2011-12-03+01:00” is a valid date.</td></tr><tr><td>DateTime</td><td>String in ISO_DATE_TIME format “YYYY-MM-DDT:HH:mm:ss” with optional zone offset. For example, “2011-12-03T10:15:30+01:00” is a vslid date.</td></tr></tbody></table>

**Note**: Date and DateTime must always be returned as a valid string. Native Date (DateTime) types in R aren't supported as returned values but can be used in the script.

If you want to return different fields than what you input, you'll need to include a getOutputSchema function in your script that defines the output and data types. Otherwise, the output will use the fields from the input data, which are taken from the step that is prior to the script step in the flow.

Use the following syntax when specifying the data types for your fields in the getOutputSchema:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>Function in R</th><th>Resulting data type</th></tr><tr><td>prep_string ()</td><td>String</td></tr><tr><td>prep_decimal ()</td><td>Decimal</td></tr><tr><td>prep_int ()</td><td>Integer</td></tr><tr><td>prep_bool ()</td><td>Boolean</td></tr><tr><td>prep_date ()</td><td>Date</td></tr><tr><td>prep_datetime ()</td><td>DateTime</td></tr></tbody></table>

The following example shows the getOutputSchema function for the postal\_cluster script:

getOutputSchema <- function() {      
  return (data.frame (
    Latitude = prep\_decimal (),
    Longitude = prep\_decimal (),
    Cluster = prep\_int ()));
}

## Connect to your Rserve server

> [!IMPORTANT]
> 
> Starting in Tableau Prep Builder version 2020.3.3, you can configure your server connection once from the top Help menu instead of setting up your connection per flow in the Script step by clicking Connect to Rserve Server and entering your connection details. You will need to reconfigure your connection using this new menu for any flows that were created in an older version of Tableau Prep Builder that you open in version 2020.3.3.

1. Select Help > Settings and Performance > Manage Analytics Extension Connection.
2. In the Select an Analytics Extension drop-down list, select Rserve.
    
    ![The Analytics Extension Connection setup login form.](/tableau/current/en-us/prep/en-us/Img/prep_scripts_r_signin.png)
3. Enter your credentials:
    - Port 6311 is the default port for plaintext Rserve servers.
    - Port 4912 is the default port for SSL-encrypted Rserve servers.
    - If the server requires credentials, enter a Username and Password.
    - If the server uses SSL encryption, select the Require SSL check box, then click the Custom configuration file link to specify a certificate for the connection.
        
        **Note**: Tableau Prep Builder doesn't provide a way to test the connection. If there is a problem with the connection an error message shows when you try and run the flow.

## Add a script to your flow

Start your Rserve server then complete the following steps:

1. Open Tableau Prep Builder click the Add connection ![A button to add a data connection.](/tableau/current/en-us/prep/en-us/Img/prep_addconnection.png) button.
    
    In web authoring, from the Home page, click Create > Flow or from the Explore page, click New > Flow. Then click Connect to Data.
2. From the list of connectors, select the file type or server that hosts your data. If prompted, enter the information needed to sign in and access your data.
3. Click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon, and select Add Script from the context menu.
    
    ![Add a Script to Tableau Prep.](/tableau/current/en-us/prep/en-us/Img/prep_script_add.png)
4. In the Script pane, under Connection type , select Rserve.
    
    ![A script to set the connection type settings.](/tableau/current/en-us/prep/en-us/Img/prep_script_script_pane.png)
5. In the File Name section, click Browse to select your script file.
6. Enter the Function Name then press Enter to run your script.
    
    ![A script to set the connection type settings.](/tableau/current/en-us/prep/en-us/Img/prep_script_pane2.png)