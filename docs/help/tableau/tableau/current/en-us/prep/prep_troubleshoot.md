---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 697735ba27b2694c7e5ebd788ce0ce86648e6e02b054670c5303969274f1ae68
title: Troubleshoot Tableau Prep Builder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56886df0932b669920c4307d85d40102a2e412d36acddcf3f68d072dddad2b7f
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Skip to main content](#main-content)

# Troubleshoot Tableau Prep Builder

This article lists problems you might encounter when using Tableau Prep Builder and suggestions for how to resolve them.

When troubleshooting issues with your flow, whether debugging for yourself or contacting support, you’ll generally need to collect the log files and crash dump files for analysis, as well as document the steps needed to reproduce the error. Providing the exact steps you took before the error occurred, as well as providing the flow file, is the best way to help the developer or Support team diagnose the issue.

## Collecting log and crash dump files

The Tableau prep log files are stored in the My Tableau Prep Repository folder. By default, the location is:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

To properly diagnose the issue, you’ll need to collect all the log files. If you are running Tableau Prep Builder, this is everything in the "My Tableau Prep Repository/Logs" folder. If you are running Tableau Prep from the command line, then include the log files from "My Tableau Prep Repository/Command Line Repository/Logs".

This table describes the different log files that are generated.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Log file name</th>
                            <th>Process that generates log file</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td>app.log</td>
                            <td>Tableau Prep.exe</td>
                            <td>User interface log file. This is produced by the JavaScript code running in the Electron process.</td>
                        </tr>
                        <tr>
                            <td>backendProcessManager.log</td>
                            <td>Tableau Prep.exe</td>
                            <td>This is produced by the JavaScript code that starts up and monitors the Java process.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>preprestapi.log</p>
                            </td>
                            <td>
                                <p>Java.exe</p>
                            </td>
                            <td>
                                <p>This is the log file produced by the Java code. Log entries regarding rest api usage, compilation, cache management, and startup and shutdown of the tabminerva (previously prepservice) process should be here.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>log.txt</td>
                            <td>
                                <p>prepservice.exe</p>
                                <p>tabminerva.exe
</p>
                            </td>
                            <td>
                                <p>This log is produced by the C++ code.</p>
                                <p>This log includes all interaction with the Tableau shared technology stack including connections to databases, queries, execution, external caching, query pipeline, protocols, and more.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>tdeserver.txt</td>
                            <td>tdeserver64.exe</td>
                            <td>
                                <p>This is the log file created by the old Tableau Data Engine. Tableau Prep still uses Tableau Data Engine.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>tabprotosrv.txt</td>
                            <td>tabprotosrv.exe</td>
                            <td>
                                <p>The protocol server log. Anything where you use a hosted database driver will produce log lines in this file.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>hyperd.log</td>
                            <td>hyperd.exe</td>
                            <td>
                                <p>The hyper log. Queries and errors related to queries are here.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Enable Query Logging

Starting in Tableau Prep Builder version 2026.2, you can turn on the Enable Query Logging setting under the Help > Settings and Performance menu without having to restart the application. When turned on, this setting generates an XML query file for each query that Tableau Prep Builder runs. This can be helpful when diagnosing issues with your flow. The logs are generated and stored in the Query folder.

![Help menu in Tableau Prep showing Setting and Performance menu options.](/tableau/current/en-us/prep/en-us/Img/prep_enable_query_logging.png)

You can find these query logs in the following directories:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### Running LogShark

LogShark is a free open source command line utility that you can use to extract information from Prep log files to troubleshoot and gain insight about errors and usage. Using the LogShark `Prep.twbx` plugin, you can generate workbooks with an error and flow dashboard to help you analyze and visualize Prep issues.

For information about installing and running LogShark, see [Get your Computer Set Up for LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc).

### Creating crash dump files

In addition to the log files you also want to collect crash dump files. Anything not in the log files might be detailed here and can help when troubleshooting the application startup, exceptions, or issues when querying .hyper.

When creating crash dump files, it is useful to create them for the following processes.

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>Process</th><th>Description</th></tr><tr><td>tabminerva.exe (previously prepservice.exe)</td><td>This is the native process that hosts the remainder of the Tableau Prep business logic. It is also the process that contains the shared Tableau native technology including database connectors.</td></tr><tr><td>hyperd.exe</td><td>This is the hyper database process. Any time a query fails. Crash dumps of hyper may be useful when a failure occurs because much of what Tableau Prep does involves queries to hyper.</td></tr></tbody></table>

To create crash dump files do the following, depending on your operating system.

#### Windows

1. Open Task Manager.
2. Right-click on the column header and select Process name and Command Line. This shows the different processes and enables you to select the one you want to use to create a crash dump file.
3. Right-click the tabminerva.exe process (previously prepservice.exe).
4. Select Create dump file.
    
    A dialog will open and show the location of the crash dump file on your system.

#### MacOS

On MacOS, there are two types of diagnostic files useful for troubleshooting Tableau Prep:

- Crash report — records the call stack at the time of the crash, similar to a stack trace.
- Core file — a full snapshot of the process's memory at the time of termination.

Both require terminating the Tableau Prep process. You’ll need to relaunch Tableau Prep after collecting these files.

**Prerequisite**: Administrator access is required for core file collection.

**Step 1**: Create a crash report

1. Open Terminal.
2. Run the command: `pgrep tabminerva | xargs kill -SEGV`
    
    This terminates the tabminerva.exe process by sending it a segmentation fault signal, which causes MacOS to generate a crash report automatically.
3. Find the saved crash report in: `~/Library/Logs/DiagnosticReports/`
    
    The file name follows the format tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.crash or tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.ips

When sending this file to Tableau Support or to the development team, make sure to state that you intentionally sent a segmentation fault signal to generate the report. This distinguishes it from a genuine crash.

**Step 2**: Create a core file

Use one of the following options to create your core file.

**Create a core file and terminate the Tableau Prep session**

1. Open Terminal.
2. Run the command `sudo chmod 1777 /cores` to grant write access to the core file directory.
3. Run the command `ulimit -c unlimited` to remove the limit on core file size for the current terminal session.
4. Run the command `pgrep tabminerva | xargs kill -SEGV` to terminate the process and generate the core file.
5. Find the core file in `/cores/` and named `core.<process_id>`.

**Create a core file and keep Tableau Prep running**

This option uses a gcore utility to capture a core dump of a running process without ending it. This process requires the Xcode Command Line tool to be installed. To check if you have this option installed, open your Terminal and run `Bash xcode-select --install`.

1. Open Terminal.
2. Run the command: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    This saves the core file to `/tmp/tabminerva.core`. Tableau Prep continues running normally.

## Common errors when using the command line to run flows

You can run flows from the command line to refresh your output files instead of opening Tableau Prep Builder to run each flow manually. While this process helps build efficiency in your flow process, if your syntax is incorrect, or you are missing credentials for your connections or output locations, you will receive errors when running this process.

For a list of all command line options supported in Tableau Prep, see [Tableau Prep Command Line Reference](https://help.tableau.com/current/prep/en-us/prep_command_line_reference.htm).

The following table describes common errors and how to resolve them. For information about how to run flows from the command line, see [Refresh flow output files from the command line](https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Error</th>
                            <th>Cause</th>
                            <th>How to fix it</th>
                        </tr>
                        <tr>
                            <td>"Missing arguments"</td>
                            <td>One of the required command line arguments is missing.</td>
                            <td>Use “tableau-prep-cli -help” to see a list of the arguments for the command line.</td>
                        </tr>
                        <tr>
                            <td>"Unable to read the connections file."</td>
                            <td>There are errors in the syntax or format in the credentials.json file for the input connections.</td>
                            <td>Check the syntax for the input connections in the .json file. For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" target="_blank" class="xref">Refresh flow output files from the command line</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>"There are errors in the flow. Unable to run the flow.</p>
                                <p> Check that the credentials .json file includes all required credentials. Open the flow in Tableau Prep Builder to view error details."</p>
                            </td>
                            <td>
                                <p>There are missing credentials in the  credentials.json file for the input connections or the flow has errors.</p>
                            </td>
                            <td>
                                <p>Check that the .json file  has the credentials for all connections, and open the flow file in Tableau Prep Builder to see if there are any errors in the flow.</p>
                                <p>If the flow has errors, you must fix them and republish the flow to Tableau Server, then try running the process again.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Could not find match for &lt;hostname of inputConnections &gt;"</td>
                            <td>The credentials.json file is missing an entry for the hostname (server name).</td>
                            <td>
                                <p>Make sure the credentials.json file includes the correct credentials for the hostname (server name).</p>
                                <p>For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" target="_blank" class="xref">Refresh flow output files from the command line</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td>"We don't have credentials of all connections in tfl/tflx file.  The following connection(s) were not found: &lt;hostname of inputConnections&gt;"</td>
                            <td>The credentials.json file is missing or has incorrect credentials for the hostname (server name) shown in the error message.</td>
                            <td>
                                <p>Make sure credentials.json file includes the correct credentials for the hostname (server name) listed in the error message.</p>
                                <p>For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" class="xref">Refresh flow output files from the command line</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Error signing in server &lt;serverUrl&gt; as a user &lt;userName&gt;. Please check the credentials."</td>
                            <td>The credentials.json file has the incorrect credentials for Tableau Server.</td>
                            <td>
                                <p>Make sure the credentials.json file includes all the correct credentials and elements for the output connection. </p>
                                <p>For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" class="xref">Refresh flow output files from the command line</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Could not sign in successfully as &lt;userName&gt; to server &lt;serverUrl&gt;(&lt;contentUrl&gt;)"</td>
                            <td>The credentials.json file has the incorrect credentials for Tableau Server.</td>
                            <td>
                                <p>Make sure the credentials.json file includes all the correct credentials and elements for the output connection.</p>
                                <p>For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" class="xref">Refresh flow output files from the command line</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td>"We don't have credentials for Tableau Server to publish extract for one or more output nodes in tfl/tflx file."</td>
                            <td>The credentials.json file was not passed in as a command line argument or it is missing the credentials for the output connection.</td>
                            <td>
                                <p>Make sure the the path to the credentials.json file is included in the command line and verify that the credentials.json file includes all the correct credentials and elements for the output connection.</p>
                                <p>For more information and examples, see <a href="https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm" class="xref">Refresh flow output files from the command line</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Loom rest api server not started"</td>
                            <td>The installation or environment setup is incorrect.</td>
                            <td>
                                <p>Make sure that Tableau Prep Builder is installed correctly and that you are running the command as an Administrator.</p>
                                <p>For information about how to install Tableau Prep Builder, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_download_and_install.htm" target="_blank">Install Tableau Desktop or Tableau Prep Builder from the User Interface</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Error. Flow file does not exist."</td>
                            <td>The path to the flow file is incorrect.</td>
                            <td>Make sure that the correct path to the flow file is included in the command line.</td>
                        </tr>
                        <tr>
                            <td>	"Error. Connections file does not exist."</td>
                            <td>The path to the credentials.json file is incorrect.</td>
                            <td>Make sure that the correct path to the credentials.json file is included in the command line.</td>
                        </tr>
                        <tr>
                            <td>"Could not find match for &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt;"</td>
                            <td>You must specify a specific Port ID when connecting to Apache Drill using ZooKeeper .</td>
                            <td>Include a credentials.json file in the command line that specifies "port": 31010 for the input credentials.</td>
                        </tr>
                    </tbody>
                </table>

## Common Tableau Prep errors

The following table describes some common errors you might encounter when using Tableau Prep along with solutions to try.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Error</th>
                            <th>Cause</th>
                            <th>How to fix it</th>
                            <th>Knowledge article</th>
                        </tr>
                        <tr>
                            <td>Can't connect to Tableau Server. Check that the server is running and that the URL is correct.

<code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code> </td>
                            <td>A proxy or firewall is blocking Tableau Prep Builder's embedded browser from completing the Tableau Cloud login handshake.</td>
                            <td>
                                <p>Work with IT to safelist Tableau Cloud URLs through the proxy.</p>
                                <p>
Sign out and back in from within Tableau Prep Builder.</p>
                                <p>
If an automatic proxy configuration script is in place, verify it handles authentication without prompting for credentials.</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment" target="_blank">Unable to sign in to Tableau Online from Tableau Prep Builder in an authentication-required Proxy environment</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>The required SSL certificate might be missing or doesn't match the Tableau Server certificate for [serverhostname]. </p>
                                <p>Also seen as "Unable to find requested certificate path for flow ID" when running flows on the server.</p>
                            </td>
                            <td>Missing SSL certificate chain file on Tableau Server, or the chain file is not installed on the machine running Tableau Prep Builder. In some cases, the issue is caused by an AWS load balancer using an incompatible TLS policy.</td>
                            <td>
                                <p>Ensure the SSL certificate chain file is uploaded to Tableau Server.</p>
                                <p>
Install the certificate on the machine running Prep Builder (if double-clicking and selecting "Install Certificate" returns "The file is invalid for use as the following: Security Certificate", the cert file itself may be malformed. Work with IT to export a valid chain file.</p>
                                <p>If behind an AWS load balancer, downgrade the policy to ELBSecurityPolicy-TLS-1-2-2017-01.</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep" target="_blank">Error - The required SSL certificate might be missing or doesn't match the Tableau Server certificate - signing in from Tableau Prep</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Prep Builder stopped running because an underlying process stopped unexpectedly. If the problem continues, try reinstalling the product.</p>
                            </td>
                            <td>
                                <p>This can be triggered by multiple factors: VPN/network configuration (confirmed with Cato Network VPN blocking localhost communication), anti-virus interference, or a corrupt port file when opening a specific .tfl file.</p>
                                <p><b>Note</b>: Tableau Prep Builder should never be installed on a Tableau Server node. This is a known cause of this error.</p>
                            </td>
                            <td>
                                <p>Reinstall, check AV exclusions, verify localhost IPv4/IPv6 communication</p>
                                <p>If VPN-specific, test with an alternate VPN to isolate; engage network team to check for localhost blocks</p>
                                <p>If tied to a specific .tfl file, collect Prep logs and IPS dumps to investigate tabminerva process crashes</p>
                                <p>Ensure Tableau Prep Builder is not installed on any Tableau Server node.</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep" target="_blank">Error: Tableau Prep stopped running because an underlying process stopped unexpectedly when starting Tableau Prep</a> </td>
                        </tr>
                        <tr>
                            <td>AqlProcessor evaluation failed: Canceled" — flow fails after a pivot step</td>
                            <td>Known issue when changing the value of a pivoted column after the pivot step.</td>
                            <td>
                                <p>Note: This fix applies to versions 2022.2 and later.</p>
                                <p>Upgrade to a version covered by the fix.</p>
                                <p>As a workaround on older versions, avoid modifying pivoted column values in steps downstream of the pivot.</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step" target="_blank">Error: System error - An error occurred while communicating with data source (LoomDataSource) occurs when changing the value of a pivoted column after the pivot step</a> </td>
                        </tr>
                        <tr>
                            <td>This flow requires more memory than is currently allocated to perform this action. Consider filtering your data or breaking the flow into smaller parts.</td>
                            <td>The size or complexity of the flow requires more memory than is available to complete the flow job in Tableau Cloud.</td>
                            <td>
                                <p>Simplify the flow. Try removing unused fields, applying filters, moving filters or aggregations before a join to shrink the table. </p>
                                <p>Try splitting the flow into smaller flows, using the flow outputs as an input for a final flow.</p>
                                <p>For more ideas see <a href="https://www.tableau.com/blog/best-practices-authoring-data-preparation-flow" target="_blank">Best Practices to Improve the Performance of Your Data Preparation Flows</a>.</p>
                            </td>
                            <td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">Error "Cannot allocate ###### bytes of memory: The `global memory limit` limit of ###### bytes was exceeded" When Attempting to Run a Flow</a>
                            </td>
                        </tr>
                        <tr>
                            <td>Unable to publish the data source" — flow runs successfully locally or when outputting to a .hyper file, but fails when publishing to Tableau Cloud.</td>
                            <td>Flow fails due to the size of the temp file exceeding Tableau Cloud limits.

Also seen when a flow fails with memory-related SQL errors (e.g., large JOIN operations) that only surface in Tableau Cloud, not locally.
</td>
                            <td>
                                <p>Switch output to a local .hyper file to confirm the issue is Cloud-specific.</p>
                                <p>
Reduce flow complexity, break into smaller flows, remove unused columns, or use live connections.</p>
                            </td>
                            <td>N/A</td>
                        </tr>
                        <tr>
                            <td>Prep Builder fails to open on Windows; debug logs show an error related to a relative temp folder path.</td>
                            <td>
                                <p>The Windows TEMP environment variable is set to a relative path (e.g., <code>%USERPROFILE%\AppData\Local\Temp</code>) or contains a duplicate path entry. </p>
                                <p>Tableau Prep Builder requires an absolute path.</p>
                            </td>
                            <td>
                                <p>Verify the Windows TEMP environment variable is set to an absolute path (e.g., <code>C:\Users[username]\AppData\Local\Temp</code>)</p>
                                <p>
Remove any duplicate entries from the TEMP variable.</p>
                            </td>
                            <td>N/A</td>
                        </tr>
                    </tbody>
                </table>

## Other articles in this section