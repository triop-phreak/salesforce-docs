---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dddf107b5fb5e97860fcafcd4056c50c4ce7ca03a4b15829eb4077a0e59f46e5
title: Automated Installation of Tableau Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/automated_install_windows.md
canonical_url: https://help.tableau.com/current/server/en-us/automated_install_windows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f384a6d9bdfeea6392f9a40855372dbd1045a8ed19030f3f212fcc96846e630
description: Automate a new Tableau Server install on Windows using the community SilentInstaller.py script.
---
[Skip to main content](#main-content)

# Automated Installation of Tableau Server

You can use `SilentInstaller.py`, a [community supported](https://www.tableau.com/support-levels-it-and-developer-tools "Opens in a new Window") Python script, to automate a new install of Tableau Server. You can download the script and use it as written, or modify it for your specific needs.

## Benefits of using the automated installer

- With a single command, you can install, configure, and run a working instance of Tableau Server.
- The `SilentInstaller.py` script can be run without user input making it suitable for automation.
- The configuration can be set once and used for all your installations, making this a repeatable process.

### When not to use the automated installer

- If you are installing Tableau Server for the first time, we recommend that you manually test your installation before automating the process. Any issues that block installation are easier to resolve interactively. After you have resolved these issues, you can perform an automated installation of Tableau Server using the `SilentInstaller.py` script.
- If you are testing or trying new configuration parameters such as authentication methods, we recommend that you manually run the installation first. Tableau Services Manager (TSM) validates configuration entities and rejects configuration parameters that are not valid. Once you have the correct parameters identified, you can use the automated installer.
- If you are unable to or do not want to enter passwords into the secrets file, using the automated installer might not be an option for you.

## Before you begin

Review [Before you install...](https://help.tableau.com/current/server/en-us/requ.htm) to make sure you have installed Microsoft Windows Server on a computer that meets the operating system requirements and the minimum hardware requirements for Tableau Server.

**Note:** If you are installing Tableau Server in a production environment, review the minimum hardware **recommendations**. The recommendations represent the minimum hardware configuration you should use for a production installation of Tableau Server.

To perform an automated installation, you use the `SilentInstaller.py` script, which relies on the Tableau Server install package as an input. Before you begin, we recommend that you download the following packages:

1. Download [Python 3.5](https://www.python.org/downloads/windows/) or later and install it on the computer where you want to install Tableau Server.
2. Download both the `SilentInstaller.py` script and the Tableau Server installer package:
    
    1. Download the `SilentInstaller.py` script from [GitHub](https://github.com/tableau/server-install-script-samples/tree/master/windows/tsm/SilentInstaller), along with config.template.json, registration.template.json, secrets.template.json, and the three bootstrap templates (bootstrap.template.json, topologyBootstrap.template.json, and workerBootstrap.template.json).
    2. Select and download the appropriate **Tableau Server installer package** from the [Tableau Server Product Downloads](https://www.tableau.com/support/releases/server/) page. The one you choose depends on the version of Microsoft Windows Server you want to use.
3. Copy the packages and templates to a location on or accessible from the computer where you are going to install Tableau Server.

## How to use the SilentInstaller.py script

The `SilentInstaller.py` script installs the Tableau Server installer package, creates the directories, sets the permissions required to run Tableau Server, and starts the Tableau Services Manager (TSM) setup. After TSM setup is complete, the `SilentInstaller.py` script runs `tsm` commands to install, configure, and start Tableau Server. By default, the `SilentInstaller.py` script activates a trial license during installation. If you have an actual product key, you can provide the product key at the command line or activate the product key after you run the `SilentInstaller.py` script. Most of the command line options in the automated installer are the same as the options used by the [tsm initialize](https://help.tableau.com/current/server/en-us/cli_initialize_tsm.htm) command.

You can run the `SilentInstaller.py` script in three modes: install the initial node, install additional nodes, and update cluster toplogy. When doing an installation for a distributed cluster, you'll run `SilentInstaller.py` with the options to install the initial node on the initial node. You'll run `SilentInstaller.py` with the options to install additional nodes on each additional node. Lastly, you'll run `SilentInstaller.py` with the options to update cluster topology on the initial node.

The `SilentInstaller.py` script is meant to be run without user interaction, so you must input all parameters into the required arguments that are passed to the `SilentInstaller.py` script. Alternatively, you can also put the required arguments into the bootstrap file. You can use the [Configuration, registration, and secrets file templates](#Configur) provided.

Use the following steps to perform an unattended installation:

### Step 1: Install the automated installer

1. Log onto the computer as a user with administrator access.
2. Download and install the `SilentInstaller.py` script, templates, and bootstrap files.

### Step 2: Create files to provide additional configuration information required to run the automated install

Since the `SilentInstaller.py` script is meant to run without user interaction, you must provide the following additional information:

1. Copy the templates, **config.template.json**, **registration.template.json**, and **secrets.template.json**, to another directory like your home directory. We don't recommend that you edit the template files directly.
2. Edit the **config.template.json** file and provide the initial node configuration settings. You must provide identity store settings for the Tableau Server computer. Depending on your network requirements, you may need to also provide the gateway settings. The caching option is set to cache and reuse data for as long as possible. Sample workbooks are installed by default. The template includes the minimum required information, so the template is a starting point. For more information on configuration settings, see [Configure Initial Node Settings](https://help.tableau.com/current/server/en-us/config_general.htm).
3. Edit the **registration.template.json** file and provide the information needed to register Tableau Server. For more information, see [Activate and Register Tableau Server](https://help.tableau.com/current/server/en-us/activate.htm).
4. Edit the **secrets.template.json** file and provide the user name and password for the TSM administrator and Tableau Server administrator accounts.
    
    - The TSM administrator account should be the same user as the Windows administrator running the script.
    - The Tableau Server administrator account is the initial account that is created by the installer and is used to administer Tableau Server.

### Step 3: Run the automated install

1. Log onto the computer as a user with administrator access.
    
    #### Install the initial node
    
    The `SilentInstaller.py` script runs the proper commands to install, activate license, configure, and start Tableau Services Manager. Run `SilentInstaller.py -h` and `SilentInstaller.py install –h` to see the full list of options and their default values.
    
    **To install the initial node:**
    
    On the initial node, at a Python prompt, type:
    
    `SilentInstaller.py install --secretsFile secrets.json --configFile myconfig.json --registrationFile registration.json TableauServer-64bit-<version>.exe`
    
    Or alternatively:
    
    `SilentInstaller.py --bootstrapFile <bootstrap file path>`
    
    <table class="simple-table">
                            <colgroup><col style="width: 15%;">
                            <col style="width: 85%;">
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <td>
                                        <p>Script Option</p>
                                    </td>
                                    <td>
                                        <p>Description</p>
                                    </td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Required switches</strong>
                                    </td>
                                    <td>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--configFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The relative or absolute path to the <a href="#ConfigFile">Server Configuration</a> JSON file.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--secretsFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The relative or absolute path to the <a href="#SecretsFile">Secrets File</a> that describes the credentials of the Windows account to authenticate to Tableau Services Manager (TSM), and the username/password of the initial administrator user for Tableau Server. The secrets file also includes the product key you want to use to activate Tableau Server. By default, the secrets file template contains a trial license. </p>
                                        <p class="note"><b>Note:</b> Providing the password in the secrets file is optional. However, if passwords are not found in the secrets file, you will be prompted to provide them during installation. </p>
                                        <p>The automated installer package includes the template for the secrets file.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--registrationFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The relative or absolute path to the <a href="#RegFile">Server Registration</a> file containing the Tableau Server registration information.</p>
                                        <p>The automated installer package includes the template for the registration file.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>&lt;installer executable file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The relative or absolute path to the Tableau Services Manager (TSM) installer.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Optional switches</strong>
                                    </td>
                                    <td>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--installDir &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The <span class="mc-variable Variables.ProductName variable">Tableau Server</span> installation directory. If you don't provide a path, the default directory <b>C:\Program Files\Tableau\Tableau Server</b> will be used.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--dataDir &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The location where the Tableau Server software configuration and data are stored. If you don't provide a path, the default directory <b>C:\ProgramData\Tableau</b> is used for the configuration and data files.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--installerLog &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>The existing directory where the installer's log files are written. If you don't provide a path, the log files will be written to your TEMP directory.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--controllerPort &lt;port number&gt;</p>
                                    </td>
                                    <td>
                                        <p>The port on which the Tableau Services Manager (TSM) Controller should run.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--coordinationserviceClientPort &lt;port number&gt;</p>
                                    </td>
                                    <td>
                                        <p>The ZooKeeper client port.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--coordinationservicePeerPort &lt;port number&gt;</p>
                                    </td>
                                    <td>
                                        <p>The ZooKeeper peer port.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--coordinationserviceLeaderPort &lt;port number&gt;</p>
                                    </td>
                                    <td>
                                        <p>The ZooKeeper leader port.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--start</p>
                                    </td>
                                    <td>
                                        <p>Whether the server should be started when setup is complete.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
    
    #### Install additional nodes
    
    The `SilentInstaller.py` script runs the proper commands to install Tableau Services Manager (TSM) on the additional node. Run `SilentInstaller.py installWorker –h` to see the full list of options and their default values.
    
    **To install additional nodes:**
    
    On each additional node, at a Python prompt, type:
    
    `SilentInstaller.py workerInstall --secretsFile secrets.json --nodeConfigurationFile nodeConfiguration.json TableauServer-64bit-<version>.exe`
    
    <table class="simple-table">
                            <colgroup><col style="width: 15%;">
                            <col style="width: 85%;">
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <td>
                                        <p>Option</p>
                                    </td>
                                    <td>
                                        <p>Description</p>
                                    </td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <p>--secretsFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Required. The relative or absolute path to the <a href="#SecretsFile">Secrets File</a> that describes the credentials of the Windows account to authenticate to Tableau Services Manager (TSM), and the username/password of the initial administrator user for Tableau Server. The secrets file also includes the product key you want to use to activate Tableau Server. By default, the secrets file template contains a trial license. </p>
                                        <p class="note"><b>Note:</b> Providing the password in the secrets file is optional. However, if passwords are not found in the secrets file, you will be prompted to provide them during installation. </p>
                                        <p>The automated installer package includes the template for the secrets file.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--nodeConfigurationFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Required. Path to the node configuration file for installing the additional node.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>(installer executable) &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Required. The final argument to the script is simply the path, absolute or relative, to the Tableau Services Manager installer executable, acquired through usual channels such as downloaded from the Tableau Website. This script is only supported for use with Tableau Services Manager.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--installDir &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Optional. The <span class="mc-variable Variables.ProductName variable">Tableau Server</span> installation directory. If blank, the default directory <b>C:\Program Files\Tableau\Tableau Server</b> will be used.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--dataDir &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Optional. The location where the Tableau Server software configuration and data are stored. If blank, the default directory <b>C:\ProgramData\Tableau</b> is used for the configuration and data files.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--installerLog &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Optional. The existing directory where the installer's log files are written. If blank, the log files will be written to the user's TEMP directory.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
    
    **Note:** The node configuration file is automatically saved after installing the first node using `SilentInstaller.py`. You can find it under the working directory of the script.
    
    #### Update cluster topology
    
    The `SilentInstaller.py` script runs the proper commands to update the cluster topology as desired for Tableau Services Manager (TSM). Run `SilentInstaller.py updateTopology –h` to see the full list of options and their default values.
    
    To update cluster topology:
    
    On the initial node, at a Python prompt, type:
    
    `SilentInstaller.py updateTopology --secretsFile secrets.json --configFile myconfig.json`
    
    <table class="simple-table">
                            <colgroup><col style="width: 15%;">
                            <col style="width: 85%;">
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <td>
                                        <p>Option</p>
                                    </td>
                                    <td>
                                        <p>Description</p>
                                    </td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <p>--secretsFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Required. The relative or absolute path to the <a href="#SecretsFile">Secrets File</a> that describes the credentials of the Windows account to authenticate to Tableau Services Manager (TSM), and the username/password of the initial administrator user for Tableau Server. The secrets file also includes the product key you want to use to activate Tableau Server. By default, the secrets file template contains a trial license. </p>
                                        <p class="note"><b>Note:</b> Providing the password in the secrets file is optional. However, if passwords are not found in the secrets file, you will be prompted to provide them during installation. </p>
                                        <p>The automated installer package includes the template for the secrets file.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>--configFile &lt;file path&gt;</p>
                                    </td>
                                    <td>
                                        <p>Required. The relative or absolute path to the <a href="#ConfigFile">Server Topology</a> file describing the Tableau Server topology to update. Only the topologyVersion part of the file will be applied, other configurations will be ignored.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## Configuration, registration, and secrets file templates

You can use the following example templates to pass data to the `SilentInstaller.py` script.

### Secrets file template example

{
    "local\_admin\_user":" ,
    "local\_admin\_pass":" ,
    "content\_admin\_user":" ,
    "content\_admin\_pass":" ,
    "product\_keys":\["trial"\]
}

The local\_admin\_user is the Windows account to authenticate to the Tableau Services Manager.

The content\_admin\_user is the initial administrative user, who acts as a superuser for all of Tableau Server with respect to creating and managing users, sites, etc.

When installing additional nodes or updating the cluster topoligy, these credentials are ignored because the initial admin user was already created when the initial node was installed.

The product\_keys is the key used to activate Tableau Services Manager. If multiple keys are specified, they will be activated one by one. In the case of non-install mode, these keys are ignored because the licenses have already been activated.

### Server Configuration file template example

```
{
"configEntities":{
    "runAsUser":{
        "_type":"runAsUserType",
        "name":"NT AUTHORITY\\NetworkService"
    },
    "gatewaySettings":{
        "_type":"gatewaySettingsType",
        "port":80,
        "firewallOpeningEnabled":true,
        "sslRedirectEnabled":true,
        "publicHost":"****replace me****",
        "publicPort":80,
        "sslEnabled":false,
        "sslPort":443
    },
    "identityStore":{
        "_type":"identityStoreType",
        "type":"local",
        "domain":"****Domain Name Here****",
        "nickname":"****Domain Nickname Here****"
    }
},
"topologyVersion":{
    "nodes":{
        "****insert nodeId (lowercase) here****": {
            "services": {
                "filestore": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "tabadmincontroller": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "clientfileservice": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "dataserver": {
                    "instances":[
                        {
                        "instanceId":"0"
                        },
                        {
                        "instanceId":"1"
                        }
                    ]
                },
                "cacheserver": {
                    "instances":[
                        {
                        "instanceId":"0"
                        },
                        {
                        "instanceId":"1"
                        }
                    ]
                },
                "vizqlserver": {
                    "instances":[
                        {
                        "instanceId":"0"
                        },
                        {
                        "instanceId":"1"
                        }
                    ]
                },
                "backgrounder": {
                    "instances":[
                        {
                        "instanceId":"0"
                        },
                        {
                        "instanceId":"1"
                        }
                    ]
                },
                "appzookeeper": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "pgsql": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "dataengine": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "licenseservice": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "searchserver": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "clustercontroller": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "tabsvc": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "vizportal": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "tabadminagent": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "clientfileservice": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                },
                "gateway": {
                    "instances":[
                        {
                        "instanceId":"0"
                        }
                    ]
                }
            }
        }
    }
}
}
			
```

### Server registration file template example

```
{
    "first_name" : "Andrew",
    "last_name" : "Smith",
    "phone" : "311-555-2368",
    "email" : "andrew.smith@mycompany.com",
    "company" : "My Company",
    "industry" : "Finance",
    "company_employees" : "500",			
    "department" : "Engineering",
    "title" : "Senior Manager",
    "city" : "Kirkland",
    "state" : "WA",
    "zip" : "98034",
    "country" : "United States",
    "opt_in" : "true",
    "eula" : "true"
}
```