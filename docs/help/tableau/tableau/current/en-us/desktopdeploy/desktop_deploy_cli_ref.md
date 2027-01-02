---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c0de9ef8049d89fc4d5d0d2a7105ea0f58b00054e0f14a5eb0cc4b4a4ccea92
title: Command Line Options and Properties
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/desktopdeploy/desktop_deploy_cli_ref.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_cli_ref.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62648da376ad3ccb41f607649aa6bab02490908871268ffe0427fddb7cb13a0a
description: Reference of command-line installer options and properties for Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Prep
---
[Skip to main content](#main-content)

# Command Line Options and Properties

The Tableau installer command line accepts two types of values: options and properties. Options are a list of flags that control the behavior of the command line. Properties provide the action or list of actions that you want implemented.

## Installer options

You can specify one or more options as part of the command line. Note the following about options:

- Each option is prefixed with a slash (`/`).
- Options must come before properties.

<table class="simple-table"><colgroup><col style="width: 200px;"> <col></colgroup><tbody><tr><th>Option</th><th>Description</th></tr><tr><td><code>quiet</code></td><td>Run the installer without messages (status or installation progress) and without requiring user interaction. The product doesn't launch after installation is complete.</td></tr><tr><td><code>passive</code></td><td>Run the installer and display dialog boxes and installation status. But does not prompt the user for input. The product launches after installation is complete.</td></tr><tr><td><code>norestart</code></td><td>Suppress any attempts to restart. By default, the installer will prompt you before restart unless you run the installer in quiet mode.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Log installation information to the specified path and file. Specify the path and file name, such as <code>/log "c:\logs\logfile.txt"</code>. The default log file is the system <code>%TEMP%</code> directory.</td></tr><tr><td><code>repair</code></td><td>Run the installer to repair an existing installation of Tableau.</td></tr><tr><td><code>uninstall</code></td><td>Uninstall an existing installation of Tableau.</td></tr><tr><td><code>h</code></td><td>Help—lists options and properties for the installer.</td></tr></tbody></table>

## Installer properties

You can include one or more properties in the command line for the installer. Note the following about these properties:

- These properties can't be used to update any settings after initial installation.

- Property names and values are case sensitive.
- There are no spaces on either side of the equal sign.
- Each property set is delimited with a space.
- Some properties are version specific.

<table class="simple-table">
                    <colgroup><col style="width: 257px;">
                    <col>
                    <col style="width: 150px;">
                    <col style="width: 184px;">
                    </colgroup><tbody>
                        <tr>
                            <th>Property</th>
                            <th>Description</th>
                            <th>Product Version </th>
                            <th>Value</th>
                        </tr>
                        <tr>
                            <td><code>ACCEPTEULA</code>
                            </td>
                            <td>
                        Accept the End User License Agreement (EULA). If you don't set this option to <code>1</code>, Tableau cannot be installed using quiet or passive mode.
                    </td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions             
                        <p>Prep: All versions</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>1=Accept <br>0=Don't accept (default)</td>
                        </tr>
                        <tr>
                            <td><code>ACTIVATE_KEY</code>
                            </td>
                            <td>
                        Activate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> or Tableau Prep Builder from the command line. You will need your product key unless you're activating in an environment that uses <span class="mc-variable Variables.IBA_lowercase variable">login-based license management</span>. Add a single command line that includes the installer option <code>ACTIVATE_KEY="&lt;key&gt;"</code>. The installer runs <code>-activate</code> to apply the product key. 
                        <p>For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_automate.htm#license" class="xref">Activate Tableau Desktop and Tableau Prep Builder</a>.</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
				<p>Prep: 2018.1.2 and later</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>Product key entered using quotes.</td>
                        </tr>
                        <tr>
                            <td><code>ACTIVATIONSERVER</code>
                            </td>
                            <td>
                        Sets the default URL for the Tableau Server you want users to use for activation when using <span class="mc-variable Variables.IBA_lowercase variable">login-based license management</span>.
                        <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/license_lblm.htm" target="_blank">Login-based License Management</a>.</p></td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                       <p>Prep: All versions</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>The URL&nbsp;of the <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> that will authorize users.</td>
                        </tr>
                        <tr>
                            <td><code>ATRENABLED</code>
                            </td>
                            <td>
                       Enable virtual desktop support. You need to enable this at install or by editing the registry if you want to use automatic license deactivation for virtual desktop support.
                        <p>For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_license_deactivate.htm" target="_blank">Configure Virtual Desktop Support</a>.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions              
                        <p>Prep:All versions</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>1=Enabled (default)<br>0=Not enabled</td>
                        </tr>
                        <tr>
                            <td><code>ATRREQUESTEDDURATIONSECONDS</code>
                            </td>
                            <td>
                        Set the length of time <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> or Tableau Prep Builder can run without contacting the ATR service before its license is automatically deactivated. The default is 1209600 seconds (14 days). This only applies if ATREnabled is set. 
                        <p>You do not need to set this option if you want to use the default of 14 days. To change the interval, specify the new interval in seconds using this option. For example, the following command installs <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, configures it for automatic license deactivation, and sets the duration to 14400 seconds (4 hours):
                        
                        <br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 ATRENABLED=1 ATRREQUESTEDDURATIONSECONDS=14400</code></p></td>
                            <td>
                      <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: All versions
</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>
                        An integer value, in seconds.
Minimum is 14400 seconds (4 hours) and maximum is 15552000 seconds (six months).<p>&nbsp;</p></td>
                        </tr>
                        <tr>
                            <td><code>AUTOSAVE</code>
                            </td>
                            <td>
                        Configure Tableau to automatically save your work. In the event that Tableau closes unexpectedly, users can open a recovered version of the workbook (.twbr) file or flow (.tflr) file.
                        <p><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b>: If you select <code>AUTOSAVE=0</code>, the option to change the <span class="uicontrol">Autosave</span> setting on the <span class="uicontrol">Help</span> menu is disabled for users.</p><p>This option is not available for Tableau Reader or Tableau Public.</p><p>For more information see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#autosave_off" target="_blank" class="xref">Turn off file recovery</a>.</p></td>
                            <td>
						<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;All versions
                        <p>Prep: All versions
</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>1=Yes (default)<br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>AUTOUPDATE</code>
                            </td>
                            <td>
                        Configure Tableau to check for product updates. You can also control which version of <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> your users will update to.
                        <br><br>If you select <code>AUTOUPDATE=0</code>, the option to change the <span class="uicontrol">Auto Update</span> and the <span class="uicontrol">Check for Product Update</span> settings on the <span class="uicontrol">Help</span> menu in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> is disabled for users.
For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_product_updates_admin.htm" class="xref">Control Product Updates for Tableau Desktop</a>.
                    </td>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions<p>Prep: Not Available</p><p>Reader: Not Available</p><p>Public: All versions</p></td>
                            <td>1=Yes (default)<br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>AUTOUPDATESERVER</code>
                            </td>
                            <td>Specify which  server to check for Tableau product updates. You can control updates for your users by customizing and hosting the <code>TableauAutoUpdate.xml</code> file along with the appropriate Tableau installer. For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_product_updates_admin.htm" class="xref">Control Product Updates for Tableau Desktop</a>.</td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: Not Available</p><p>Reader: Not Available
</p><p>Public: Not Available

                    </p></td>
                            <td>A host name, such as <code>assets.internal.lan</code>. The default is <br><code>downloads.tableau.com</code></td>
                        </tr>
                        <tr>
                            <td><code>CRASHDUMP</code>
                            </td>
                            <td>
                        If Tableau has a problem and shuts down unexpectedly,  crash dump files and logs are generated. Use this option to enable or disable this option from the command line.                        <p>For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#error_off" target="_blank" class="xref">Turn off error reporting</a>.</p><p>This option is not available on the Mac.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>                        Prep: All versions
</p><p>Reader: All versions
</p><p>                        Public: All versions
                    </p></td>
                            <td>1=Yes (default) <br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>CUSTOMSAMPLESDIR</code>
                            </td>
                            <td>
                        Specify a local directory path to custom sample workbooks. You can replace the default Tableau accelerator workbooks with up to 5 custom sample workbooks for your organization.
                    <p>For more information, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#custom_samples" class="xref">Replace accelerator workbooks with custom workbooks (Tableau Desktop only)</a>.</p><p>Applies to <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> only.</p></td>
                            <td>
                       <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;All versions
                        <p>Prep: Not available</p><p>Reader: Not available</p><p>Public: Not available</p><p>
                    </p></td>
                            <td>
                        The full local file path to the custom samples directory that you created.
                        <p>For example "C:\Users\mkim\Documents\My Tableau Repository\CustomSamples"</p><p>Network directories aren't supported.</p></td>
                        </tr>
                        <tr>
                            <td><code>DESKTOPSHORTCUT</code>
                            </td>
                            <td>Create a desktop shortcut.</td>
                            <td>
                       <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All  versions
                        <p>Prep: All versions</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>1=Yes (default) <br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>DISABLEEXTENSIONS</code>
                            </td>
                            <td>
                       Enable viz and dashboard extensions to expand functionality with the help of web applications created by Tableau and third-party developers.                        <p>By default,  extensions are allowed.  If you don't want to make this option available to your users set <code>DISABLEEXTENSIONS=1</code> to disable this functionality. </p><p>For more information about this feature, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm" target="_blank">Use Dashboard Extensions</a> or <a href="https://help.tableau.com/current/pro/desktop/en-us/viz_extensions.htm">Add Viz Extensions to Your Worksheet</a> in the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> online help. For more information about data security when using extensions, see <a href="https://help.tableau.com/current/server/en-us/security_extensions.htm" target="_blank">Extension Security - Best Practices for Deployment</a>. For information about how to disable this feature after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">Disable Dashboard and Viz extensions (Tableau Desktop only)</a>.</p></td>
                            <td>
                       <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>:&nbsp;All versions
                        <p>Prep:Not available</p><p>Reader: All Versions</p><p>Public: Not available</p></td>
                            <td>1=Yes <br>0=No (default)</td>
                        </tr>
                        <tr>
                            <td><code>DISABLENETWORKEXTENSIONS</code>
                            </td>
                            <td>
                        Network-enabled extensions are extensions that run on non-Tableau web servers that can be located inside or outside of your local network. Network-enabled extensions could potentially communicate with other web resources, depending on their design.  If  you don't want to make this option available to your users  set <code>DISABLENETWORKEXTENSIONS=1</code>.
                        <p>For more information about extensions, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm#Data" target="_blank">Data security, Network-enabled and Sandbox-extensions</a> in the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> help. For  information about data security when using extensions, see <a href="https://help.tableau.com/current/server/en-us/security_extensions.htm" target="_blank">Extension Security - Best Practices for Deployment</a>. For information about how to disable this feature after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">Disable Dashboard and Viz extensions (Tableau Desktop only)</a>.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: Not available </p><p>Reader: All Versions</p><p>Public: Not available</p></td>
                            <td>1=Yes <br>0=No (default)</td>
                        </tr>
                        <tr>
                            <td><code>DISABLESANDBOXEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau Sandboxed extensions are Tableau trusted extensions that run on Tableau web servers. These extensions employ W3C standards, such as Content Security Policy (CSP), to ensure the extension can’t make network calls outside of the Tableau Sandboxed extension host.   If you don't want to make this option available to your users set <code>DISABLESANDBOXEXTENSIONS=1</code>.</p>
                                <p>For more information about this feature, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm" target="_blank">Use Dashboard Extensions</a> or <a href="https://help.tableau.com/current/pro/desktop/en-us/viz_extensions.htm">Add Viz Extensions to Your Worksheet</a> in the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> online help. For more information about data security when using extensions, see <a href="https://help.tableau.com/current/server/en-us/security_extensions.htm" target="_blank">Extension Security - Best Practices for Deployment</a>. For information about how to disable this feature after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">Disable Dashboard and Viz extensions (Tableau Desktop only)</a>.</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 and later
</p>
                                <p>Prep: Not available
</p>
                                <p>Reader: All Versions
</p>
                                <p>Public: Not available

</p>
                            </td>
                            <td>
                                <p>1=Yes
</p>
                                <p>0=No (default)

</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISABLETABTRUSTEDEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau-built extensions are Tableau Trusted extensions that run on Tableau web servers. These extensions are built by and maintained by Tableau Development, following Salesforce Software Development Lifecyle (SDLC) standards.  If you don't want to make this option available to your users set <code>DISABLETABTRUSTEDEXTENSIONS=1</code>.
</p>
                                <p>For more information about this feature, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm" target="_blank">Use Dashboard Extensions</a> or <a href="https://help.tableau.com/current/pro/desktop/en-us/viz_extensions.htm">Add Viz Extensions to Your Worksheet</a> in the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> online help. For more information about data security when using extensions, see <a href="https://help.tableau.com/current/server/en-us/security_extensions.htm" target="_blank">Extension Security - Best Practices for Deployment</a>. For information about how to disable this feature after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">Disable Dashboard and Viz extensions (Tableau Desktop only)</a>.</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 and later
</p>
                                <p>Prep: Not available
</p>
                                <p>Reader: All Versions
</p>
                                <p>Public: Not available

</p>
                            </td>
                            <td>
                                <p>1=Yes
</p>
                                <p>0=No (default)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISABLE3PTRUSTEDEXTENSIONS</code>
                            </td>
                            <td>
                                <p>Tableau Trusted Partner-built extensions are Tableau Trusted extensions that run on Tableau web servers. These extensions are developed and maintained by third-party accredited Salesforce or Tableau partners on Tableau Exchange, but reviewed and deployed by Tableau.  If you don't want to make this option available to your users set <code>DISABLE3PTRUSTEDEXTENSIONS=1</code>.</p>
                                <p>For more information about this feature, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_extensions.htm" target="_blank">Use Dashboard Extensions</a> or <a href="https://help.tableau.com/current/pro/desktop/en-us/viz_extensions.htm">Add Viz Extensions to Your Worksheet</a> in the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> online help. For more information about data security when using extensions, see <a href="https://help.tableau.com/current/server/en-us/security_extensions.htm" target="_blank">Extension Security - Best Practices for Deployment</a>. For information about how to disable this feature after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#dashboard_extensions" class="xref">Disable Dashboard and Viz extensions (Tableau Desktop only)</a>.</p>
                            </td>
                            <td>
                                <p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2025.3 and later
</p>
                                <p>Prep: Not available
</p>
                                <p>Reader: All Versions
</p>
                                <p>Public: Not available

</p>
                            </td>
                            <td>
                                <p>1=Yes
</p>
                                <p>0=No (default)
</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>DISCOVERPANEURL</code>
                            </td>
                            <td>
                        Create custom content hosted using an https enabled URL and show it in the Discover pane on the Start page for <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> instead of the default content provided by Tableau.
                        <p>Use this <a href="https://github.com/tableau/discover-pane-template" target="_blank">template</a> to follow the same layout for your content.</p><p>For Windows, include the property DISCOVERPANEURL="&lt;https://YourWebPage.com&gt;" in the command line during install.</p><p>For example <code>Tableau_&lt;product_installer_name&gt;.exe DISCOVERPANEURL="https://YourWebPage.com"</code></p><p>For information about how to configure custom content for the Discover pane after install, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#custom_discover_pane" class="xref">Configure the Discover pane to show custom content (Tableau Desktop only)</a>.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions                        <p>Prep: Not available</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>The URL of your custom web page. For example "https://help.tableau.com"</td>
                        </tr>
                        <tr>
                            <td><code>DRIVERDIR</code>
                            </td>
                            <td>
                       The default location for drivers is Program Files/Tableau/Drivers. This location is shared by <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder and Tableau Bridge.
                        <p>
                       For Windows, you can specify an  installation directory (other than the default) for drivers. This option creates the directory and creates an entry in the HKEY_LOCAL_MACHINE\ registry.</p><p>Whichever application changes the directory last is the new directory that all three applications will point to.</p><p>If you change the driver directory, any drivers that were installed in the previous directory must be manually moved to the new directory. Otherwise the application may not find the driver.</p><p>For more information about driver requirements for connectors see <a href="https://help.tableau.com/current/pro/desktop/en-us/help.htm#exampleconnections_overview.htm" target="_blank">Connector Examples</a> in the online help. For information about downloading drivers see the <a href="https://www.tableau.com/support/drivers" target="_blank">Drivers Download</a> page.</p></td>
                            <td>
                       <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: All versions</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>A path such as <code>D:\Drivers</code></td>
                        </tr>
                        <tr>
                            <td><code>INSTALLDIR</code>
                            </td>
                            <td>
                        Specify an installation directory other than the default.
                        <p>If you specify a custom directory for the install location and plan to install future  releases  to this same location, you  need to specify a version specific sub-folder to install to. Otherwise you will need to uninstall the previous version first.</p><p>Side-by-side installs of multiple versions in the same sub-directory is not supported.</p></td>
                            <td>
                      <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All  versions
                        <p>Prep: All versions</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>A path such as <code>D:\Software\Tableau</code>. </td>
                        </tr>
                        <tr>
                            <td><code>LBLM</code>
                            </td>
                            <td>
                        Set to <code>enabled</code> (the default), the licensing screens will present the two options for activation (product key, or credentials).
                        <p>Set to <code>disabled</code>, <span class="mc-variable Variables.IBA_lowercase variable">login-based license management</span> will not appear on the licensing screens.</p><p>Set to <code>required</code>, <span class="mc-variable Variables.IBA_lowercase variable">login-based license management</span> is the only way to activate the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (when the licensing screen appears, it will offer only the credentials option for activation).</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: All versions</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>
                                <p>enabled</p>
                                <p>disabled</p>
                                <p>required</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>RECLAIMLICENSE</code>
                            </td>
                            <td>
                      Add a single command line that includes <code>RECLAIMLICENSE=1</code> to deactivate any perpetual (or subscription in version 2018.3 and later) product key when uninstalling <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.
                        <p>This option is not available for Mac or Tableau Prep.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep Not available</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>
                                <p>1=Yes  <br>0=No (default)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>REGISTER</code>
                            </td>
                            <td>
                        Automatically register <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> or Tableau Prep Builder during install. Add a single command line that includes the installer option <code>REGISTER=1</code>. The installer runs -register to complete the registration.
                        <p>This option uses the registration information in the registry location HKEY_CURRENT_USER\Software\Tableau\Registration\Data. For information about how to add this information to the registry, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_automate.htm#register" class="xref">Register Tableau Desktop and Tableau Prep Builder</a>.</p><p>This option is not available on the Mac.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: All versions</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>
                                <p>1=Yes  <br>0=No (default)</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>REMOVEINSTALLEDAPP</code>
                            </td>
                            <td>
                        Automatically remove all versions of  versions 9.3 and later when installing from the command line. To remove versions 9.2 and earlier, you must manually uninstall them. 
                        <p>This option is not available on the Mac.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions                        <p>Prep Not Available</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>1=Yes  <br>0=No (default)</td>
                        </tr>
                        <tr>
                            <td><code>REPORTINGSERVER</code>
                            </td>
                            <td>For desktop license reporting.
                        Specify the instance or instances of Tableau Server where license reporting information is sent. Requires Tableau Server in your organization to be enabled for <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> license reporting. For details, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_reporting_admin.htm#enable" class="xref">Enable and configure Tableau Desktop reporting</a>.
                        <br><br>Separate multiple server URLs with a comma. For example, the following command installs <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> and configures it to report to two Tableau Server instances:
                        <br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 REPORTINGSERVER="http://mytableau,https://mytableau02:8060"</code></td>
                            <td>
                        Desktop: All Versions
                        <p>Prep: Not Available</p><p>Reader: Not available</p><p>Public: Not available</p></td>
                            <td>A server URL, such as <code>http://mytableau</code>.</td>
                        </tr>
                        <tr>
                            <td><code>SCHEDULEREPORTINTERVAL</code>
                            </td>
                            <td>
                        For desktop license reporting. Specify the interval that <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> will use to report licensing information to Tableau Server. Tableau Server must be enabled for <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> license reporting. For details, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_reporting_admin.htm#enable" class="xref">Enable and configure Tableau Desktop reporting</a>.
                        <br><br>You do not need to set this option if you want to use the default of eight hours. To change the interval, specify the new interval in seconds using this option. For example, the following command installs <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, configures it to report to two Tableau Server instances, and sets the reporting interval to four hours (14,400 seconds):
                        
                        <br><br><code>tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=14400 REPORTINGSERVER="http://mytableau,https://mytableau02:8060"</code></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All 
                        Versions
                        <p>Prep:&nbsp; Not Available </p><p>Reader: Not available</p><p>Public: Not available</p><p>
                        </p></td>
                            <td>
                        An integer value, in seconds.
                        <p>The default is <code>28800</code> (8 hours).</p></td>
                        </tr>
                        <tr>
                            <td><code>SENDTELEMETRY</code>
                            </td>
                            <td>
                                <p>Tableau collects data that helps us learn how our products are being used so we can improve existing features and develop new ones. All usage data is collected and handled according to the <a href="https://www.salesforce.com/company/privacy/" target="_blank">Privacy Policy</a>. If you don't want to participate in this option, you can opt out during or after install.</p>
                                <p>For Windows, to turn off this option from the command line during install, add a command line that includes the property <code>SENDTELEMETRY=0</code>.</p>
                                <p>To enable or disable this option after install for Windows and on the Mac see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#usage" class="xref">Turn off usage reporting</a>.</p>
                            </td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions                        <p>Prep:&nbsp;All versions</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>1=Yes  (default)<br>0=No </td>
                        </tr>
                        <tr>
                            <td><code>SILENTLYREGISTERUSER</code>
                            </td>
                            <td>Silently send registration information to Tableau so that users do not have to complete the registration dialog when working in a multiple virtual machine environment.</td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 2019.4 and later
                        <p>Prep: All versions</p><p>Reader: All versions</p><p>Public:  All versions</p></td>
                            <td>true=Enabled</td>
                        </tr>
                        <tr>
                            <td><code>SKIPAPPLICATIONLAUNCH</code>
                            </td>
                            <td>
                        You can set <code>SKIPAPPLICATIONLAUNCH=1</code> to prevent the new application from opening automatically when the install process is complete. This option applies to manual installs and automatic updates. This option doesn't apply to quiet installs, as the application doesn't open automatically when using that option.
                        <p>This option is not available on the Mac.</p></td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions                        <p>Prep: Not Available</p><p>Reader: Not Available</p><p>Public: All versions</p></td>
                            <td>1=Yes  <br>0=No (default)</td>
                        </tr>
                        <tr>
                            <td><code>STARTMENUSHORTCUT</code>
                            </td>
                            <td>Create a Tableau entry on the Windows Start menu.</td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All  versions
                        <p>Prep: All versions</p><p>Reader: All versions</p><p>Public: All versions</p></td>
                            <td>1=Yes (default) <br>0=No</td>
                        </tr>
                        <tr>
                            <td><code>SYNCHRONOUSLICENSECHECK</code>
                            </td>
                            <td>Verify the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> license  when <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> starts, so that the license state is up-to-date when working in a multiple virtual machine environment.</td>
                            <td>
                       <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: All versions</p><p>Reader: Not Available</p><p>Public: Not Available</p></td>
                            <td>true=Enabled</td>
                        </tr>
                        <tr>
                            <td><code>WEBVIEWTOGGLEWEBZONESENABLED</code>
                            </td>
                            <td>Allow Web Page objects in dashboards to display a targeted URL. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboards_create.htm#Add_objects" target="_blank">Add dashboard objects</a>.</td>
                            <td>
                        <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: All versions
                        <p>Prep: Not available</p><p>Reader: Not Available</p><p>Public: All versions</p></td>
                            <td>1=Yes  (default)<br>0=No </td>
                        </tr>
                    </tbody>
                </table>