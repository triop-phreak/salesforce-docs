---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d89b56099cc903e4a74956e3b19a2542541915cd07201136b8f7e0cc3ed6f1a3
title: Install the RMT Server Using Command Line
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9bd5c3a18751a2f6eb27a6ac0ef70709743cb829f23eccb267829ba8153ce50
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Install the RMT Server Using Command Line

The Resource Monitoring Tool Server (RMT Server) hosts the web application that users interact with. It also does much of the background processing to collate and monitor the data from the Agents. The RMT Server must be installed on dedicated hardware.

This topic describes the steps you can use to install the RMT Server using command line. Command line installation is supported on both Windows and Linux operating systems.

In an effort to align with our company values of Equality, we have changed non-inclusive terminology where possible. Because changing terms in certain places can causing a breaking change, we maintain the existing terminology. So, you may continue to see the terms in CLI commands and options, installation folders, configuration files. and other instances. For more information, see [About Tableau Help](https://help.tableau.com/current/tableau/en-us/about-tableau-help.htm).

**To install the RMT Server:**

1. **Run the RMT Server setup program:**
    
    1. Download the RMT Server installer and save it to a location that you can access from the machine where you plan to install the RMT Server.
    2. Open the command prompt as an administrator.
    3. Navigate to the location of the RMT Server installer and run the exe file using the following command
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Note:** Use the /silent or /quiet switch to run the setup unattended and without displaying any UI or prompts.
        
        The default install folder is usually like this: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. To provide a different install location run the following command:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        Full list of all the install command properties and switches can be found in [this section](#Windows-install-switches) below.
    
    This installs the package and the prerequisites including RabbitMQ, Erlang, and a PostgreSQL database. The PostgreSQL database is used to store usage data gathered from Tableau Server. It will then proceed to install the RMT Server.
2. **Configure the RMT Server:**
    1. Run the following command and provide the options:
        
        `rmtadmin master-setup [options]`
        
        The configuration options can be supplied either through the command prompt, a configuration file. If you do not supply the options, the default values will be applied except for the administrator password. The administrator user name will be set to admin and you will be prompted to provide the password.
        
        Example command including the required password parameter:
        
        `rmtadmin master-setup --admin-username=<name the administrator user> --admin-password=<administrator user password>`
        
        The following table lists the required and some commonly used options used to configure the RMT Server. For a full list of the configurations options, see [rmtadmin Command Line Utility](https://help.tableau.com/current/server/en-us/rmt-admin-cmdline.htm) .
        
        **Note:** Require HTTPS option ensures secure communications between the RMT Server and users. When you require HTTPS for communications, you must also select a mode for the certificate that should be used for these communications. The table below includes the various options. To learn more about these modes and certificates, see [SSL Certificate Mode and Requirements](https://help.tableau.com/current/server/en-us/rmt-admin-installation.htm#SSL-Win)
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col>
                                            </colgroup><thead>
                                                <tr>
                                                    <th>Option</th>
                                                    <th>Required?</th>
                                                    <th>Default</th>
                                                    <th>Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>admin-password	
</td>
                                                    <td>
                                                        <p>Yes
</p>
                                                        <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	
</p>
                                                    </td>
                                                    <td>n/a</td>
                                                    <td>
The password for the administrator user. 
</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-password-file	</td>
                                                    <td>
                                                        <p>No
</p>
                                                        <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	</p>
                                                    </td>
                                                    <td>	n/a	</td>
                                                    <td>The file where the password for the administrator user is stored.
</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-username	</td>
                                                    <td>No	</td>
                                                    <td>	admin	</td>
                                                    <td>	The username for the administrator user.</td>
                                                </tr>
                                                <tr>
                                                    <td>http-port	</td>
                                                    <td>No	</td>
                                                    <td>80	</td>
                                                    <td>&nbsp;</td>
                                                </tr>
                                                <tr>
                                                    <td>require-https		</td>
                                                    <td>No</td>
                                                    <td>True</td>
                                                    <td>If <code>True</code>, http is not available. <br><br>If <code>False</code>, http will forward to https.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-mode	</td>
                                                    <td>No</td>
                                                    <td>
                                                        <p>	'Default'	</p>
                                                        <p>Available options:</p>
                                                        <ul>
                                                            <li>Default</li>
                                                            <li>Store</li>
                                                            <li>Local</li>
                                                        </ul>
                                                    </td>
                                                    <td>
                                                        <p>The type of certificate search to perform for the HTTPS certificate.</p>
                                                        <p><b>Default:</b> This mode uses the default self-signed certificate supplied by the installer.</p>
                                                        <p><b>Store:</b> This allows you to enter the thumbprint of a certificate in the Windows certificate store.</p>
                                                        <p><b>Local:</b> Allows you to specify a file-based certificate in the <b>config</b> folder.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-store-thumbprint			</td>
                                                    <td>No</td>
                                                    <td>Null</td>
                                                    <td>The HTTPS certificate hash/thumbprint to search for in 'store' certificate mode.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-name		</td>
                                                    <td>No</td>
                                                    <td>
                                                        <p>Null</p>
                                                        <p>Note: If not specified, the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> is installed with a self-signed certificate and will use that certificate for HTTPS communications. </p>
                                                    </td>
                                                    <td>The name of the HTTPS certificate file without the file extension.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password		</td>
                                                    <td>No</td>
                                                    <td>Null</td>
                                                    <td>The password to use for the HTTPS certificate.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password-file		</td>
                                                    <td>No</td>
                                                    <td>Null	</td>
                                                    <td>The path to the file containing the password to use for the HTTPS certificate.</td>
                                                </tr>
                                            </tbody>
                                        </table>
3. **Create an environment:**
    
    1. Run the following command to create an environment:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure the environment using the options available for this command. Here are some key configuration options to consider:
        
        - The Tableau Server REST API and the Tableau Server Repository configurations are used to communicate with Tableau Server. The Tableau Server Repository configuration is optional, but is a preferred method to access Tableau Server.
        - You have the option to configure secure encrypted connection when RMT connects to Tableau Server Repository. In order to use SSL connections between RMT and Tableau Server Repository database, Tableau Server must be configured to use SSL. For more information, see [Configure SSL for Internal Postgres Communication](https://help.tableau.com/current/server/en-us/ssl_config_postgres.htm).
        
        The following table lists the some of the common options. To see a full list of options, see [rmtadmin Command Line Utility](https://help.tableau.com/current/server/en-us/rmt-admin-cmdline.htm) .
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col style="width: 234px;">
                                            </colgroup><thead>
                                                <tr>
                                                    <th>Option</th>
                                                    <th>Required?</th>
                                                    <th>Default</th>
                                                    <th>Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>--name</td>
                                                    <td>Yes</td>
                                                    <td>n/a</td>
                                                    <td>	The name of the environment. </td>
                                                </tr>
                                                <tr>
                                                    <td>--gateway-url</td>
                                                    <td>
                                                        <p>Yes</p>
                                                        <p>&nbsp;</p>
                                                    </td>
                                                    <td>n/a</td>
                                                    <td>
                                                        <p>URL used to access the Tableau Server gateway.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--version	</td>
                                                    <td>Yes</td>
                                                    <td>n/a</td>
                                                    <td> Tableau Server version that this environment will be monitoring. </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-username	</td>
                                                    <td>No</td>
                                                    <td>Null</td>
                                                    <td>User name of the account used to connect to Tableau Server APIs. The user account should be a Tableau Server administrator with access to all Tableau Server sites. </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password</td>
                                                    <td>
                                                        <p>No </p>
                                                        <p>(If you specify the Tableau API&nbsp;user name, you will either provide the password, or specify the file path and file that has the password)</p>
                                                    </td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>
                                                        <p>Password of the Tableau Server API&nbsp;user account used to connect to Tableau Server APIs. </p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password-file		</td>
                                                    <td>No </td>
                                                    <td>Null</td>
                                                    <td>The path to the file and the name of the file containing the password of the Tableau Server API&nbsp;user account.</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-server	</td>
                                                    <td>Yes</td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>This is the server name for the PostgreSQL database that in installed with Tableau Server</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-port	</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>The port number of the Tableau Server Repository database. </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-username		</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Username used to connect to PostgreSQL database installed with the Tableau Server Repository.</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password		</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Password for the user account used to connect to the PostgreSQL database that is installed with the Tableau Server .</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password-file</td>
                                                    <td>No</td>
                                                    <td>Null </td>
                                                    <td>The path including the file name where the password for the user account used to connect to the PostgreSQL database that is installed with Tableau Server. </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-mode</td>
                                                    <td>
                                                        <p>No</p>
                                                    </td>
                                                    <td>Prefer</td>
                                                    <td>
                                                        <p>Tableau Server Repository SSL&nbsp;Mode:</p>
                                                        <p><b>Prefer</b> SSL or <b>Require</b> SSL to configure SSL connections to Tableau Repository. </p>
                                                        <p><b>Disable</b> to never use SSL to make Tableau Server Repository connections. </p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-thumbprint	
</td>
                                                    <td>
                                                        <p>No	</p>
                                                    </td>
                                                    <td>Null</td>
                                                    <td>You can choose to either supply the thumbprint that was generated by Tableau Server, or copy the <b>server.crt</b> file to the Resource Monitoring Tool  Server(RMT Server) machine. If you choose to copy the certificate file, you don't have to supply the thumbprint. For more information, see <a href="https://help.tableau.com/current/server/en-us/ssl_config_direct_cx.htm" class="xref">Configure Postgres SSL to Allow Direct Connections from Clients</a>.</td>
                                                </tr>
                                            </tbody>
                                        </table>
    2. Download the bootstrap file to a location that can be accessed from the Tableau Server nodes.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Windows install properties and switches

Switches:

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>Switch</th>
                                    <th>Description</th>
                                    <th>Comments</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>/install | /uninstall</code>
                                    </td>
                                    <td>Run Setup to either install or uninstall <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td>
                                    <td>
                                        <p>Default is to install, displaying UI and all prompts. If no directory is specified using the InstallFolder property on a fresh install, C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> is assumed. If <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> is already installed, Setup will assume the same location as the current installation.</p>
                                        <p>To completely remove <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> including the data directory, use, <code>/uninstall DELTEDATADIR=1</code></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>/passive</code>
                                    </td>
                                    <td>Run Setup with minimal UI and no prompts.</td>
                                    <td>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td><code>/quiet | /silent</code>
                                    </td>
                                    <td>Run Setup in unattended, fully silent mode. No web interface or prompts are displayed.</td>
                                    <td>Use either /quiet or /silent, not both.</td>
                                </tr>
                                <tr>
                                    <td><code>/norestart</code>
                                    </td>
                                    <td>Run Setup without restarting Windows, even if a restart is necessary.</td>
                                    <td>In certain rare cases, a restart cannot be suppressed, even when this option is used. This is most likely when an earlier system restart was skipped. For example, if restart was skipped during installation of other software.</td>
                                </tr>
                                <tr>
                                    <td><code>/log &lt;log-file&gt;</code>
                                    </td>
                                    <td>Log information to the specified file and path.

By default log files are created in %TEMP% with a naming convention of Tableau_Resource_Monitoring_Tool_&lt;version_code&gt;.</td>
                                    <td>
                                        <p>If no file location is specified, the log file is written to the TEMP folder - <i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i>. Check this log file for errors after installation.

</p>
                                        <p>For example: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

Properties:

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>Property</th>
                                    <th>Description</th>
                                    <th>Comments</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code>
                                    </td>
                                    <td>Install to the specified non-default install location.</td>
                                    <td>
                                        <p>Specifies the location to install RMT. If not used, RMT is installed to <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.

</p>
                                        <p>Example: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master</code></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>ACCEPTEULA=1|0</code>
                                    </td>
                                    <td>Accept the End User License Agreement (EULA). Required for quiet, silent, and passive install on both initial and additional nodes. 1 = true, accept the EULA, 0 = false, do not accept the EULA. </td>
                                    <td>If not included when using /passive, /silent or /quiet, Setup fails silently.
If included but set to 0, Setup fails.</td>
                                </tr>
                            </tbody>
                        </table>

**To install the RMT Server:**

1. **Install the RMT Server:**
    
    1. Download the rpm or .deb RMT Server installer and save it to a location that you can access from the machine where you plan to install the RMT Server.
    2. Log in to the machine where you want the RMT Server installed as a user that has sudo access.
    3. Run the following command to install the RMT Server, where <version> is formatted as major-minor-maintenance:
        
        For RHEL like distribution including CentOS:
        
        sudo yum install <path/to/rmtserverinstaller>/Tabrmt-Master-x86\_64-<version>.rpm
        
        For Ubuntu distributions:
        
        sudo apt install ./ <path/to/rmtserverinstaller>/Tabrmt-Master-amd64-<version>.deb
    
    This installs the package and the prerequisites including RabbitMQ, Erlang, and a PostgreSQL database. The PostgreSQL database is used to store usage data gathered from Tableau Server. It will then proceed to install the RMT Server.
2. **Initialize RMT Server:**
    
    You must explicitly accept the End User License Agreement (EULA) when you initialize RMT Server. You also have the option to specify non-default configurations. To initialize RMT Server with a default configuration, run this command :
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    The EULA can be found in the `/opt/tableau/tabrmt/master/docs` folder.
    
    Beginning in version 2023.1 you can specify a custom Run As account to be used by RMT, as well as other configuration options. By default, RMT creates and uses an account called `rmt-master` to run under. To specify a custom Run As account to be used by RMT Server, include the `--unprivileged-user` option when you run the initialization script. For information about all the available switches for the `initialize-rmt-master` script, see [RMT Server Initialization Script Options](https://help.tableau.com/current/server/en-us/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Configure the RMT Server:**
    1. Run the following command as the `tabrmt-master` user:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        The configuration options can be supplied either through the command prompt or a configuration file. If you do not supply the options, the default values will be applied, except for the administrator password. The administrator username will be set to admin and you will be prompted to provide the password.
        
        Example command including the required password parameter:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        The following table lists the required and some commonly used options to configure the RMT Server. For a full list of the configurations options, see [rmtadmin Command Line Utility](https://help.tableau.com/current/server/en-us/rmt-admin-cmdline.htm) .
        
        **Note:** Require HTTPS option ensures secure communications between the RMT Server and users. When you require HTTPS for communications, you must also select a mode for the certificate that should be used for these communications. The table below includes the various options. To learn more about these modes and certificates, see [Install the Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-admin-installation.htm#ssl-linux)
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col>
                                            <col>
                                            <col>
                                            <col>
                                            </colgroup><thead>
                                                <tr>
                                                    <th>Option</th>
                                                    <th>Required?</th>
                                                    <th>
                                                        <p>Default</p>
                                                    </th>
                                                    <th>Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>admin-password	
</td>
                                                    <td>
                                                        <p>	Yes
</p>
                                                        <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	
</p>
                                                    </td>
                                                    <td>n/a</td>
                                                    <td>The password for the administrator user. 
</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-password-file	</td>
                                                    <td>
                                                        <p>No</p>
                                                        <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	</p>
                                                    </td>
                                                    <td>	n/a	</td>
                                                    <td>
                                                        <p>The file where the password for the administrator user is stored.
</p>
                                                        <p class="note"><b>Note:</b> <code>tabrmt-master</code> user must have access to this file.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>admin-username	</td>
                                                    <td>No	</td>
                                                    <td>	admin	</td>
                                                    <td>	The username for the administrator user.</td>
                                                </tr>
                                                <tr>
                                                    <td>http-port	</td>
                                                    <td>	No	</td>
                                                    <td>80	</td>
                                                    <td>&nbsp;</td>
                                                </tr>
                                                <tr>
                                                    <td>require-https		</td>
                                                    <td>No</td>
                                                    <td>	True</td>
                                                    <td>
                                                        <p>Redirect http traffic to HTTPS.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-mode	</td>
                                                    <td>	No</td>
                                                    <td>
                                                        <p>Available Options:</p>
                                                        <ul>
                                                            <li>Default</li>
                                                            <li>Local</li>
                                                        </ul>
                                                    </td>
                                                    <td>
                                                        <p>	The type of certificate search to perform for the HTTPS certificate.</p>
                                                        <p><b>Default:</b> This mode uses the default self-signed certificate supplied by the installer.</p>
                                                        <p><b>Local:</b> Allows you to specify a file-based certificate in the <i>&lt;installation directory&gt;\config</i> folder. By default this is <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-name</td>
                                                    <td>
                                                        <p>	No	</p>
                                                        <p>Note: If not specified, the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> is installed with a self-signed certificate and will use that certificate for HTTPS communications. </p>
                                                    </td>
                                                    <td>Null	</td>
                                                    <td>The name of the HTTPS certificate file without the file extension.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password	</td>
                                                    <td>No</td>
                                                    <td>Null</td>
                                                    <td>The password to use for the HTTPS certificate.</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password-file	</td>
                                                    <td>No	</td>
                                                    <td>Null	</td>
                                                    <td>The path to the file containing the password to use for the HTTPS certificate.</td>
                                                </tr>
                                            </tbody>
                                        </table>
4. **Create an environment:**
    
    1. Run the following command to create an environment:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configure the environment using the options available for this command. Here are some key configuration options to consider:
        
        - The Tableau Server REST API and the Tableau Server Repository configurations are used to communicate with Tableau Server. The Tableau Server Repository configuration is optional, but is a preferred method to access Tableau Server.
        - You have the option to configure secure encrypted connection when RMT connects to Tableau Server Repository. In order to use SSL connections between RMT and Tableau Server Repository database, Tableau Server must be configured to use SSL. For more information, see [Configure SSL for Internal Postgres Communication](https://help.tableau.com/current/server/en-us/ssl_config_postgres.htm).
        
        The following table lists the some of the common options. To see a full list of options, see [rmtadmin Command Line Utility](https://help.tableau.com/current/server/en-us/rmt-admin-cmdline.htm) .
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col style="width: 234px;">
                                            </colgroup><thead>
                                                <tr>
                                                    <th>Option</th>
                                                    <th>Required?</th>
                                                    <th>Default</th>
                                                    <th>Description</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>--name</td>
                                                    <td>Yes</td>
                                                    <td>n/a</td>
                                                    <td>	The name of the environment. </td>
                                                </tr>
                                                <tr>
                                                    <td>--gateway-url</td>
                                                    <td>
                                                        <p>Yes</p>
                                                        <p>&nbsp;</p>
                                                    </td>
                                                    <td>n/a</td>
                                                    <td>
                                                        <p>URL used to access the Tableau Server gateway.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--version	</td>
                                                    <td>Yes</td>
                                                    <td>n/a</td>
                                                    <td> Tableau Server version that this environment will be monitoring. </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-username	</td>
                                                    <td>No</td>
                                                    <td>Null</td>
                                                    <td>User name of the account used to connect to Tableau Server APIs. The user account should be a Tableau Server administrator with access to all Tableau Server sites. </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password</td>
                                                    <td>
                                                        <p>No </p>
                                                        <p>(If you specify the Tableau API&nbsp;user name, you will either provide the password, or specify the file path and file that has the password)</p>
                                                    </td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>
                                                        <p>Password of the Tableau Server API&nbsp;user account used to connect to Tableau Server APIs. </p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password-file		</td>
                                                    <td>No </td>
                                                    <td>Null</td>
                                                    <td>The path to the file and the name of the file containing the password of the Tableau Server API&nbsp;user account.</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-server	</td>
                                                    <td>Yes</td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>This is the server name for the PostgreSQL database that in installed with Tableau Server</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-port	</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>The port number of the Tableau Server Repository database. </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-username		</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Username used to connect to PostgreSQL database installed with the Tableau Server Repository.</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password		</td>
                                                    <td>Yes</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Password for the user account used to connect to the PostgreSQL database that is installed with the Tableau Server .</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password-file</td>
                                                    <td>No</td>
                                                    <td>Null </td>
                                                    <td>The path including the file name where the password for the user account used to connect to the PostgreSQL database that is installed with Tableau Server. </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-mode</td>
                                                    <td>
                                                        <p>No</p>
                                                    </td>
                                                    <td>Prefer</td>
                                                    <td>
                                                        <p>Tableau Server Repository SSL&nbsp;Mode:</p>
                                                        <p><b>Prefer</b> SSL or <b>Require</b> SSL to configure SSL connections to Tableau Repository. </p>
                                                        <p><b>Disable</b> to never use SSL to make Tableau Server Repository connections. </p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-thumbprint	
</td>
                                                    <td>
                                                        <p>No	</p>
                                                    </td>
                                                    <td>Null</td>
                                                    <td>You can choose to either supply the thumbprint that was generated by Tableau Server, or copy the <b>server.crt</b> file to the Resource Monitoring Tool Server(RMT&nbsp;Server) machine. If you choose to copy the certificate file, you don't have to supply the thumbprint. For more information, see <a href="https://help.tableau.com/current/server/en-us/ssl_config_direct_cx.htm" class="xref">Configure Postgres SSL to Allow Direct Connections from Clients</a>.</td>
                                                </tr>
                                            </tbody>
                                        </table>
    2. Download the bootstrap file to a location that can be accessed from the Tableau Server nodes.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Optional step - only if not using SSD:** The Resource Monitoring Toolis optimized for SSD by default. If you are not using SSD hardware, run the command:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

## Who can do this

To install Resource Monitoring Tool, you must have all the following:

**Windows**

- Administrator permissions on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.

Linux

- Full sudo access for the user account that is used to install the Agent.
- Resource Monitoring Tool Administrator account

## Next Step

[Install the Agent Using Command Line](https://help.tableau.com/current/server/en-us/rmt-admin-agent-install-cli.htm)