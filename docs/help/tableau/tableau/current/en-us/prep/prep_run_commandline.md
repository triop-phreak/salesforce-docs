---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5699a9f3c21f01dc7ec1f356bbcd14ade5d0c2a15b1ae02c791ed433d36bcd26
title: Refresh flow output files from the command line
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_run_commandline.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44c4ca2b07b781f847b1bc373140936bcdf8fb7cbfbeb5f4d27993b497874a61
description: Refresh flow output files from the command line in Tableau Prep Builder.
---
[Skip to main content](#main-content)

# Refresh flow output files from the command line

_Supported in Tableau Prep Builder only._

You can run your flow from the command line to refresh your flow output instead of running the flow from Tableau Prep Builder. You can run one flow at a time using this method. This option is available on both Windows and Mac machines where Tableau Prep Builder is installed.

For a list of all command line options supported in Tableau Prep, see [Tableau Prep Command Line Reference](https://help.tableau.com/current/prep/en-us/prep_command_line_reference.htm).

**Note**: If you're using Login-based License Management (LBLM), make sure to periodically open Tableau Prep and sign in to the Tableau Server environment or Tableau Cloud site you used to activate. Otherwise the lease can expire, causing flows run via the command line to fail. You can also contact your administrator to change your lease duration to the maximum length. See [Login -based License Management](https://help.tableau.com/current/server/en-us/license_lblm.htm) for more information.

**Connector limitations:**

- **JDBC or ODBC connectors**: Flows that include these connectors can be run from the command line starting in version 2019.2.3.
- **Cloud connectors**: Flows that include cloud connectors, such as Google BigQuery, can't be run from the command line. Instead run the flow manually or run the flow on a schedule in Tableau Server or Tableau Cloud using Tableau Prep Conductor. For more information, see [Keep Flow Data Fresh](https://help.tableau.com/current/prep/en-us/prep_conductor_overview.htm).
- **Single Sign-on authentication**: Running flows from the command line isn't supported if you use single-sign-on authentication. You can run flows from Tableau Prep Builder instead.
- **Multi-factor authentication**: The Tableau Prep Command Line Interface (CLI) does not support Tableau with Multifactor authentication (MFA). For more information, see [Could Not Publish Tableau Prep Flow Using the Command Line After Enabling MFA in Tableau Cloud](https://help.salesforce.com/s/articleView?id=001534203&type=1) in the Tableau Knowledge Base.

For Windows machines, you can also schedule this process using Windows Task Scheduler. For more information, see [Task Scheduler](https://docs.microsoft.com/en-us/windows/desktop/taskschd/task-scheduler-start-page) in the Microsoft online help.

When you run flows from the command line, Tableau Prep Builder refreshes all outputs for the flow using the settings for the output steps specified in Tableau Prep Builder. For information about how to specify your output locations, see [Create data extract files and published data sources](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#Extract). For information about setting your write options (version 2020.2.1 and later), see [Configure write options](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm#flow-writeoptions).

## Before running the flow

To run the flow from the command line, you'll need administrator privileges on the machine where you are running the flow and you'll need the following information:

- The path where Tableau Prep Builder is installed.
- If connecting to databases and publishing output files to a server or a database (version 2020.3.1 and later) - create a credentials .json file that includes all required credentials.
- The path where the Tableau Flow (.tfl) file is located.

### Credentials .json file requirements

**Note:** Credentials .json files are not required if the flow connects to and outputs to local files, files stored on a network share or input files that use Windows Authentication (SSPI). For more information about Windows Authentication, see [SSPI Model](https://docs.microsoft.com/en-us/windows/desktop/SecAuthN/sspi-model) in the Microsoft online help.

Tableau Prep Builder uses information from the flow file and from the credentials .json file to run the flow when you have remote connections. For example, the database name for your remote connections and the project name for your output files come from the flow, and the server name and the sign in credentials come from the credentials .json file.

- If you plan to reuse the file, place it in a folder where it won't be overwritten by the Tableau Prep Builder install process.
- If you are running a flow that includes any of the following, you must include a .json file that includes the credentials that are required to connect.
    - Connects to database files or published data sources.
    - The output is published to a server or to a database (version 2020.3.1 and later).
    - The flow includes script steps for Rserve or TabPy. The .json file must include the credentials that are required to connect to these services. For more information, refer to the array requirements for your version below.
- The credentials specified in your flow and the credentials included in your .json file must match, otherwise the flow will fail to run.
- When you run the process, the hostname, port, and username are used to find the matching connection in the Tableau flow file (.tfl) and updated before running the process. Port ID and Site ID are optional if your connections don't require this information.
- If connecting to a published data source, include hostname, contentUrl, and port (80 for http and 443 for https) in the input connections. The hostname is required to find the matching connection in the Tableau flow file (.tfl), and the contentUrl and port are used to establish the connection to the server.
- If you connect to Tableau Cloud, include the port (80 or 443) in the input connections for the pod that you are connecting to and In the Server connections URl make sure to include the corresponding pod prefix along with online.tableau.com. For more information about Tableau Cloud, see [Tableau Bridge connections to Tableau Cloud](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#tableau-bridge-connections-to-tableau-online) in the Tableau Cloud help.
- (version 2021.4.1 and later) If you include parameters in your flow, you can create and include a parameters override .json file in the command line to change parameter values from the current default values. For more information, see [Run flows that include parameter values](#flow_parameters).

Depending on your Tableau Prep Builder version, your credential information may be formatted differently. Click on the tab below to view the credential format for your Tableau Prep Builder version.

Depending on your connections, include your server or database credentials or both. When your flow connects to and outputs to the same server or database, you only need to include a single block in the .json file. If you connect to a server or database that uses different credentials, use a comma delimited array.

<table class="simple-table">
                            <colgroup><col style="width: 264px;">
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>Server connections</th>
                                    <th>Database connections</th>
                                    <th>Rserver or Tableau Python connections</th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Connection block name: "tableauServerConnections"</p>
                                        <p>Include the following data in the array:</p>
                                        <ul>
                                            <li>serverUrl (Server name) For Tableau Cloud, include the corresponding pod prefix along with online.tableau.com. For example "https://10az.online.tableau.com"</li>
                                            <li>contentUrl (Site ID. This appears after /site/ in the URL for Tableau Server or Tableau Cloud. For example "https://my.server/#/site/mysite" set <code>"contentUrl": "mysite"</code>.))</li>
                                            <li>port (Port ID)</li>
                                            <li>username</li>
                                            <li>password</li>
                                        </ul>
                                    </td>
                                    <td>
                                        <p>Connection block name: "databaseConnections"</p>
                                        <p>Include the following data in the array:</p>
                                        <ul>
                                            <li>hostname (Server name) </li>
                                            <li>port (Port ID)</li>
                                            <li>username</li>
                                            <li>password</li>
                                        </ul>
                                    </td>
                                    <td>
                                        <p>Only include this array if your flow includes script steps for R or TabPy.</p>
                                        <p>Connection block name: "extensions"</p>
                                        <p>Include the following data in the array:</p>
                                        <ul>
                                            <li>extensionName: Specify <code>"rSupport"</code> or <code>"pythonSupport"</code></li>
                                            <li>regular: Include "host"and "port". You can also include "username" or "sslCertificate" (content of your public .pem file encoded as base64 string) if applicable.</li>
                                            <li>sensitive: Include "password" if you use one. Otherwise include a blank array.</li>
                                        </ul>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

**Note**: ContentUrl is always required in the .json file for sever connections. If connecting to a default site, for example "https://my.server/#/site/", set ContentUrl to blank. For example `"contentUrl": ""`

### Run flows that include parameter values

_Supported in Tableau Prep Builder version 2021.4.1 and later._

To run flows from the command line that include parameter values, you can create a parameters override .json file that includes the parameter values that you want to use. These values override the current (default) values defined for the parameters.

This is a separate file from your credentials.json file and includes your parameter names and values.

**Note**: Starting in version 2022.1.1, parameter values no longer need to be enclosed in quotes. In prior versions, all parameter names and values must include quotes.

**Example**:

{
    "Parameter 1": Value 1,
    "Number Parameter": 40,
    "Boolean Parameter": True
}				

When you run the flow include -p --parameters and the name of your file in the command line.

**Examples:**

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json
```

### Examples

This section shows different examples of credentials files that you can create using the credentials .json requirements.

#### Connecting to a server connection

This example shows a .json credentials file that connects to and outputs to a server connection that uses the same credentials:

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
 \]
}				

#### Connecting to a server connection and output to a database connection

This example shows a .json credentials file that connects to a server connection and outputs to a database connection:

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
\],
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port":"5439",
    "username":"jsmith",
    "password":"p@s$w0rd!"
   }
 \]
}

#### Flow includes Rserve and TabPy script connections and outputs to a database connection

This example shows a .json credentials file that includes Rserve and Tabpy credentials and outputs to a database connection:

{
 "extensions": \[
    {
	  "extensionName": "rSupport",
	  "regular": {
		"host": "localhost",
		"port": "9000",
		"username": "jsmith"
	},
	"sensitive": {	
	  "password": "pwd"	
	}
   },
   {
	"extensionName": "pythonSupport",
	"regular": {
	  "host": "localhost",
	  "port": "9000"
	},
	"sensitive": {
	}
   }
 \],										
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port": "5439",
    "username": "jsmith",
    "password": "p@s$w0rd!"
   },
   {
    "hostname":"mysql.mydb.tsi.lan",
    "port": "3306",
    "username": "jsmith",
    "password": "mspa$$w0rd"
   }
 \]
}			

#### Connecting to and outputting to different database connections

This example shows a .json credentials file that connects to and outputs to different database connections:

{
 "databaseConnections":\[
{
  "hostname":"example123.redshift.amazonaws.com",
  "port": "5439",
  "username": "jsmith",
  "password": "p@s$w0rd!"
 },
 {
   "hostname":"mysql.mydb.tsi.lan",
   "port": "3306",
   "username": "jsmith",
   "password": "mspa$$w0rd"
  }
 \]
}			

Enter an array for your input and output connections.

**Note**: If using Tableau Prep Builder version 2018.2.2 through 2018.3.1, always include the "inputConnections" and "outputConnections" arrays even if the flow doesn't have remote connections for inputs or outputs. Just leave those arrays blank. If you are using Tableau Prep Builder version 2018.3.2 and later you don't need to include the blank arrays.

<table class="simple-table">
                            <colgroup><col style="width: 260px;">
                            <col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>Input connections </th>
                                    <th>Output connections </th>
                                    <th>Rserver or Tableau Python connections</th>
                                </tr>
                                <tr>
                                    <td>
                                        <ul>
                                            <li>hostname (Server name)</li>
                                            <li>contentUrl (Always required for published data sources. See <span class="uicontrol">Output connections</span> for description.)</li>
                                            <li>port (Port ID)</li>
                                            <li>username</li>
                                            <li>password</li>
                                        </ul>
                                    </td>
                                    <td>
                                        <ul>
                                            <li>serverUrl</li>
                                            <li>contentUrl (Site ID. This appears after /site/ in the URL for Tableau Server or Tableau Cloud. For example "https://my.server/#/site/mysite" set <code>"contentUrl": "mysite"</code>.)</li>
                                            <li>username</li>
                                            <li>password</li>
                                        </ul>
                                    </td>
                                    <td>
                                        <p>Only include this array if your flow includes script steps for R or TabPy that require a password.</p>
                                        <ul>
                                            <li>extensionName: Specify <code>"rSupport"</code> or <code>"pythonSupport"</code></li>
                                            <li>credentials: Include "password" .</li>
                                        </ul>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

### Examples

This section shows two different examples of credentials files that you can create using the credentials .json requirements.

#### Connecting to a published data source

This example shows a .json credentials file that connects to a published data source and outputs data to a server that includes a Site ID

**Note**: If the inputConnection or outputConnection uses the Default site, for example "https://my.server/#/site/", set ContentUrl to blank. For example `"contentUrl": ""`

{ 
  "inputConnections":\[
    {
     "hostname":"https://my.server",
     "contentUrl": "mysite",
     "port":443,								
     "username": "jsmith",
     "password": "passw0rd$"
    }
 \],
  "outputConnections":\[
    {
     "serverUrl":"https://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    }
 \]
}

#### Connecting to two databases

This example shows a .json credentials file that connects to MySQL and Oracle and outputs data to a server that includes a Site ID.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  },
    {
     "hostname":"Oracle.example.lan",
     "port":5678,
     "username": "jsmith",				
     "password": "passw0rd" 
  }
\], 
  "outputConnections":\[
    {
     "serverUrl":"http://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    } 
  \]
}

#### Flow includes script steps for Rserve and TabPy and connects to a database

This example shows a .json credentials file that includes the password for Rserve and TabPy services and connects to MySQL.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  }
\], 
  "extensions":\[
    {
     "extensionName":"rSupport",
     "credentials":{
     "password":"pwd",
    }
  },
   {
	"extensionName" : "pythonSupport",
	"credentials": {
	"password": "pwd"
	}
   } 
  \]
}

### Tips for creating your credentials file

To avoid errors when running the flow, make sure your credentials file follows these guidelines:

- If using Tableau Prep Builder version 2018.2.2 through 2018.3.1, always include the "inputConnections" and "outputConnections" arrays even if the flow doesn't have remote connections for inputs or outputs. Just leave those arrays blank.
    
    If you are using Tableau Prep Builder version 2018.3.2 and later you don't need to include the blank array.
    
    - No remote input connection? Include this syntax at the top of the .json file
        
        {
         "inputConnections":\[
          \],
    - No remote output connection? Include this syntax at the bottom of the .json file
    
    "outputConnections":\[
      \]
    }
- No port ID for your input connection or the port is specified as part of the server name.
    
    If there is no port ID for your connection, don't include the `"port":xxxx,` reference in the .json file, not even `"port": ""`. If the port ID is included in the server name, include the port ID in the host name. For example `"hostname": "mssql.example.lan,1234"`
- When referencing the `"serverUrl":` don't include a "/" at the end of the address. For example, use this `"serverUrl": "http://server"` not this `"serverUrl": "http://server/"`.
- If you have multiple input or output connections include the credentials for each one in the file.
- If connecting to published data sources, make sure to include the hostname and contentUrl in the input connections.

## Run the flow

> [!IMPORTANT]
> 
> The examples below include the name change for "Tableau Prep" version 2019.1.2 to "Tableau Prep Builder". If you are using an earlier version of the product use "Tableau Prep" instead.

1. Open the command prompt or terminal command prompt (MacOS) as an Administrator.
2. Run one of the following commands using the syntax shown below.
    
    - The flow connects to local files or files stored on a network share and publishes to local files, files stored on a network share or uses Windows authentication:
        
        **Note**: If connecting to or outputting to files stored on a network share, use the UNC format for the path: \\\\server\\path\\file name. It can't be password protected.
        
        **Windows**
        
        ```
         "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl
        ```
    - The flow connects to databases or publishes to a server:
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl
        ```
    - The flow file or credentials file is stored on a network share (use the UNC format for the path: \\\\server\\path\\file name):
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "\server\path\[your credential file name].json" -t "\server\path\[your flow file name].tfl"
        ```
        
        **Mac:** Map the network share to /Volumes in Finder so that it is persistent, then use `/Volumes/.../[your file]` to specify the path:
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c /Volumes/.../[your credential file name].json -t path/to/[your flow file name].tfl
        ```

For common errors and resolutions see [Common errors when using the command line to run flows](https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#cli_common_errors).

## Run the flow with incremental refresh enabled

_Supported in Tableau Prep Builder version 2020.2.1 and later, and on the web starting in version 2020.4. Incremental refresh is not currently supported when writing flow outputs to Microsoft Excel._

If you don't have Tableau Prep Conductor enabled on your server to schedule your flow runs, you can run your flow using incremental refresh from the command line. Simply include the parameter `--incrementalRefresh` in your command line as shown in the example below.

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl
```

If the input steps in your flow have incremental refresh enabled and the incremental refresh parameters are properly configured, Tableau Prep Builder will do the following:

- All inputs in the flow that have incremental refresh enabled will run all corresponding outputs using incremental refresh.
- If no input in the flow has incremental refresh enabled, all outputs will be run using full refresh. A message will show the refresh method details.
- If some inputs in the flow have incremental refresh enabled, the corresponding outputs will run using incremental refresh. The other outputs will be run using full refresh and a message will show the refresh method details.

For more information about configuring flows to use incremental refresh, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm)

## Command options

If you want to view the help options, include `-h` in the command line.

<table class="simple-table">
                    <tbody>
                        <tr>
                            <th style="text-align: left;">Command options</th>
                            <th style="text-align: left;">Description</th>
                            <th style="text-align: left;">Notes</th>
                        </tr>
                        <tr>
                            <td><code>-c</code> , <code>--connections &lt;arg&gt;</code></td>
                            <td>The connection path to the credentials file.</td>
                            <td>Requires the path to where the credentials file is located.</td>
                        </tr>
                        <tr>
                            <td><code>-d</code>, <code>--debug</code></td>
                            <td>Debug the flow process.</td>
                            <td>Include this option to view more information to help debug a problem with refreshing the flow. Log files are stored in: <code>My Tableau Prep Builder Repository\Command Line Repository\Logs</code></td>
                        </tr>
                        <tr>
                            <td><code>-dsv</code>,<code> --disableSslValidation</code></td>
                            <td>Disable SSL validation </td>
                            <td>Run the flow without performing certificate validation. When running this option on MacOS,  a dialog may show  asking for the keychain user and password. Starting with Tableau Prep Builder version 2019.3.2, you can pass in this additional parameter  to disable this keychain dialog. For example: /<code>Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></td>
                        </tr>
                        <tr>
                            <td><code>-h</code>, <code>--help</code></td>
                            <td>View the help for syntax options.</td>
                            <td>
                                <p>The help option or a syntax error shows the following information:</p><pre xml:space="preserve">usage: tableau-prep-cli [-c &lt;arg&gt;] [-d]  [-h] [-t &lt;arg&gt;]</pre><pre xml:space="preserve">-c,--connections &lt;arg&gt;        Path to a file with all connection information</pre><pre xml:space="preserve">-d,--debug                    This option is for debugging</pre><pre xml:space="preserve">-dsv,--disableSslValidation   Disable SSL validation</pre><pre xml:space="preserve">-h,--help                     Print usage message</pre><pre xml:space="preserve">-inc,--incrementalRefresh     Run incremental refresh for all outputs that are configured to support it</pre><pre xml:space="preserve">-t,--tflFile &lt;arg&gt;            The Tableau Prep Builder flow file	</pre>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-inc</code>, <code>--incrementalRefresh</code></td>
                            <td>Run incremental refresh for all outputs that are configured to use it.</td>
                            <td>
                                <p>Include this option to run incremental refresh for all inputs that are configured to use it. Incremental refresh enables Tableau Prep Builder to  retrieve and process only new rows instead of all rows in a flow.</p>
                                <p>The incremental refresh configuration settings on the input  steps determine which flow outputs can be run incrementally. All other outputs will be run using a full refresh and a message will show the refresh method details.</p>
                                <p>For more information about running flows using incremental refresh, see <a href="https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm" class="xref"> Refresh Flow Data Using Incremental Refresh </a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-t</code>, <code>--tflFile &lt;arg&gt;</code></td>
                            <td>The .tfl flow file</td>
                            <td>Requires the path to where the .tfl flow file is located.</td>
                        </tr>
                        <tr>
                            <td><code>-p</code>, <code>--parameters	</code></td>
                            <td>	The parameters override .json file	</td>
                            <td>	Include this file if you want to override the current (default) parameter values applied to your flow. For more information about using flow parameters, see <a href="https://help.tableau.com/current/prep/en-us/prep_parameters.htm" class="xref">Create and Use Parameters in&nbsp;Flows</a></td>
                        </tr>
                    </tbody>
                </table>

## Syntax examples

The command lines below show four different examples for running a flow using the following criteria:

- **Tableau Prep Builder version**: 2022.1.1
    
    > [!IMPORTANT]
    > 
    > The examples below include the name change for Tableau Prep version 2019.1.2 to Tableau Prep Builder. If you are using an earlier version of the product use "Tableau Prep" instead.
- **Flow name**: Flow1.tfl
- **Flow location**: C:\\Users\\jsmith\\Documents\\My Tableau Prep Builder Repository\\Flows
- **Credentials file name**: Flow 1.json
- **Credentials file location**: C:\\Users\\jsmith\\Desktop\\Flow credentials
- **Credentials file location stored on a network share**: \\tsi.lan\\files\\Flow credentials

#### The flow connects to and publishes to local files

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### The flow connects to and publishes to local files and uses the short form for incremental refresh

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -inc -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -inc -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### The flow connects to databases and publishes to a server

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\C:\Users\jsmith\Desktop\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Users/jsmith/Desktop/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### The flow publishes to a server and the credentials file is stored on a network share

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\\tsi.lan\files\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Volumes/files/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```