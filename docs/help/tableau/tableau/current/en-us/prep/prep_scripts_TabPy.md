---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eace1798fd856923357135750a0aa29876389a7aeeb83856c07a6167f27aab7
title: Use Python scripts in your flow
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_scripts_TabPy.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_scripts_TabPy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ea228a2b28654c9cd1213cc14a0d3dda2fa8597929a5ba3722347395279aa7b
description: Use Python scripts via TabPy in a Tableau Prep flow.
---
[Skip to main content](#main-content)

# Use Python scripts in your flow

**Disclaimer:** This topic includes information about a third-party product. Please note that while we make every effort to keep references to third-party content accurate, the information we provide here might change without notice as python changes. For the most up-to-date information, please consult the python documentation and support.

Python is a widely used high-level programming language for general-purpose programming. By sending Python commands to an external service through Tableau Prep Builder, you can easily extend your data preparation options by performing actions like adding row numbers, ranking fields, filling down fields and performing other cleaning operations that you might otherwise do using calculated fields.

To include Python scripts in your flow, you need to configure a connection between Tableau and a TabPy server. Then you can use Python scripts to apply supported functions to data from your flow using a pandas dataframe. When you add a script step to your flow and specify the configuration details, file, and function that you want to use, data is securely passed to the TabPy server, the expressions in the script are applied, and the results are returned as a table that you can clean or output as needed.

You can run flows that include script steps in Tableau Server as long as you have configured a connection to your TabPy server. Running flows with script steps in Tableau Cloud, isn't currently supported. To configure Tableau Server, see [Configure the Tableau Python (TabPy) server for Tableau Server](#TabServer_TabPy).

For information about how to configure sites on Tableau Server with analytics extensions for workbooks, see [Configure Connections with Analytics Extensions](https://help.tableau.com/current/server/en-us/config_r_tabpy.htm).

## Prerequisites

To include Python scripts in your flow, complete the following setup. Creating or running flows with script steps in Tableau Cloud isn't currently supported.

1. Download and install [Python](https://www.python.org/downloads/). Download and install the most current version of Python for Linux, Mac or Windows.
2. Download and install the Tableau Python server ([TabPy](https://github.com/tableau/TabPy)). Follow the installation and configuration instructions for installing TabPy. Tableau Prep Builder uses TabPy to pass data from your flow through TabPy as the input, applies your script, then returns the results back to the flow.
3. Install Pandas. Run `pip3 install pandas`. You must use a pandas data frame in your scripts to integrate with Tableau Prep Builder.

### Configure the Tableau Python (TabPy) server for Tableau Server

If you plan to publish, create, edit, and run flows that include script steps in Tableau Server, you will need to configure a connection between your TabPy server and Tableau Server.

- **Version 2019.3 and later**: You can run published flows that include script steps in Tableau Server.
- **Version 2020.4.1 and later**: You can create, edit, and run flows that include script steps in Tableau Server.
- **Tableau Cloud**: Creating or running flows with script steps isn't currently supported.

1. Open the TSM command line/shell .
2. Enter the following commands to set the host address, port values and connect timeout:
    
    `tsm security maestro-tabpy-ssl enable --connection-type {maestro-tabpy-secure/maestro-tabpy} --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`
    
    - Select `{maestro-tabpy-secure}` to enable a secure connection or `{maestro-tabpy}` to enable an unsecured connection.
    - If you select `{maestro-tabpy-secure}`, specify the certificate file `-cf<certificate file path>` in the command line.
    - Specify the `--tabpy-connect-timeout-ms <TabPy connect timeout>` in milliseconds. For example `--tabpy-connect-timeout-ms 900000`.
3. To disable the TabPy connection enter the following command
    
    `tsm security maestro-tabpy-ssl disable`

## Create your python script

When you create your script, include a function that specifies a pandas (pd.DataFrame) as an argument of the function. This will call your data from Tableau Prep Builder. You will also need to return the results in a pandas (pd.DataFrame) using supported data types.

For example to add encoding to a set of fields in a flow, you could write the following script:

def encode(input):     
  le = preprocessing.LabelEncoder()
  Return pd.DataFrame({
    'Opportunity Number' : input\['Opportunity Number'\],
    'Supplies Subgroup Encoded' : le.fit\_transform(input\['Supplies Subgroup'\]),
    'Region Encoded' : le.fit\_transform(input\['Region'\]),
    'Route To Market Encoded' : le.fit\_transform(input\['Route To Market'\]),
    'Opportunity Result Encoded' : le.fit\_transform(input\['Opportunity Result'\]),
    'Competitor Type Encoded' : le.fit\_transform(input\['Competitor Type'\]),
    'Supplies Group Encoded' : le.fit\_transform(input\['Supplies Group'\]),
})

The following data types are supported:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>Data type in Tableau Prep Builder</th><th>Data type in&nbsp;Python</th></tr><tr><td>String</td><td>Standard UTF-8 string</td></tr><tr><td>Decimal</td><td>Double</td></tr><tr><td>Int</td><td>Integer</td></tr><tr><td>Bool</td><td>Boolean</td></tr><tr><td>Date</td><td>String in ISO_DATE format “YYYY-MM-DD” with optional zone offset. For example, “2011-12-03” is a valid date.</td></tr><tr><td>DateTime</td><td>String in ISO_DATE_TIME format “YYYY-MM-DDT:HH:mm:ss” with optional zone offset. For example, “2011-12-03T10:15:30+01:00” is a vslid date.</td></tr></tbody></table>

**Note**: Date and DateTime must always be returned as a valid string.

If you want to return different fields than what you input, you'll need to include a get\_output\_schema function in your script that defines the output and data types. Otherwise, the output will use the fields from the input data, which are taken from the step that is prior to the script step in the flow.

Use the following syntax when specifying the data types for your fields in the get\_output\_schema:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>Function in Python</th><th>Resulting data type</th></tr><tr><td>prep_string()</td><td>String</td></tr><tr><td>prep_decimal()</td><td>Decimal</td></tr><tr><td>prep_int()</td><td>Integer</td></tr><tr><td>prep_bool()</td><td>Boolean</td></tr><tr><td>prep_date()</td><td>Date</td></tr><tr><td>prep_datetime()</td><td>DateTime</td></tr></tbody></table>

Square brackets can be used to access rows from a DataFrame. Single brackets output a Pandas Series, while a double bracket will output a Pandas DataFrame.

def create\_key(df):
return pd.DataFrame({
"Key": \['12345'\]
})

The following example shows the get\_output\_schema function added to the field encoding python script:

def get\_output\_schema():       
  return pd.DataFrame({
    'Opportunity Number' : prep\_int(),
    'Supplies Subgroup Encoded' : prep\_int(),
    'Region Encoded' : prep\_int(),
    'Route To Market Encoded' : prep\_int(),
    'Opportunity Result Encoded' : prep\_int(),
    'Competitor Type Encoded' : prep\_int(),
    'Supplies Group Encoded' : prep\_int()
})

## Connect to your Tableau Python (TabPy) server

> [!IMPORTANT]
> 
> Starting in Tableau Prep Builder version 2020.3.3, you can configure your server connection once from the top Help menu instead of setting up your connection per flow in the Script step by clicking Connect to Tableau Python (TabPy) Server and entering your connection details. You will need to reconfigure your connection using this new menu for any flows that were created in an older version of Tableau Prep Builder that you open in version 2020.3.3.

1. Select Help > Settings and Performance > Manage Analytics Extension Connection.
2. In the Select an Analytics Extension drop-down list, select Tableau Python (TabPy) Server.
    
    ![The Analytics Extension Connection setup login form.](/tableau/current/en-us/prep/en-us/Img/prep_scripts_tabpy_signin.png)
3. Enter your credentials:
    - Port 9004 is the default port for TabPy.
    - If the server requires credentials, enter a username and password.
    - If the server uses SSL encryption, select the Require SSL check box, then click the No custom configuration file specified... link to select a certificate for the connection. This is your SSL server certificate file.
        
        **Note**: Tableau Prep Builder doesn't provide a way to test the connection. If there is a problem with the connection an error message shows.

## Add a script to your flow

Start your TabPy server then complete the following steps:

**Note**: TabPy requires tornado package version 5.1.1 to run. If you receive the error 'tornado.web' has no attribute 'asynchronous' when trying to start TabPy, from the command line run `pip list` to check the version of tornado that was installed. If you have a different version installed, download the [tornado package version 5.1.1](https://pypi.org/project/tornado/5.1.1/#files). Then run `pip uninstall tornado` to uninstall your current version, then run `pip install tornado==5.1.1` to install the required version.

1. Open Tableau Prep Builder and click the Add connection![A button to add a data connection.](/tableau/current/en-us/prep/en-us/Img/prep_addconnection.png) button.
    
    In web authoring, from the Home page, click Create > Flow or from the Explore page, click New > Flow. Then click Connect to Data.
2. From the list of connectors, select the file type or server that hosts your data. If prompted, enter the information needed to sign in and access your data.
3. Click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon, and select Add Script from the context menu.
    
    ![Add a Script to Tableau Prep.](/tableau/current/en-us/prep/en-us/Img/prep_script_add.png)
4. In the Script pane, in the Connection type section, select Tableau Python (TabPy) Server.
    
    ![prep\_scripts\_python2.png](/tableau/current/en-us/prep/en-us/Img/prep_scripts_python2.png)
5. In the File Name section, click Browse to select your script file.
6. Enter the Function Name then press Enter to run your script.
    
    ![A script to set the connection type settings.](/tableau/current/en-us/prep/en-us/Img/prep_scripts_python_pane.png)