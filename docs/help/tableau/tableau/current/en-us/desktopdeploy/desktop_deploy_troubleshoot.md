---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ed227865c226de7316d0a9814ad4c211470c6099ffdd1d1e3ca14eb33994827
title: Troubleshoot Your Tableau Desktop or Tableau Prep Builder Installation
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 936993834d5f17791407e4faf861ab581de37e52cf172392f41cb27309458ea9
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Troubleshoot Your Tableau Desktop or Tableau Prep Builder Installation

When you install Tableau Desktop or Tableau Prep Builder, the installation might not always go exactly as planned. In this article you can find information about how to troubleshoot issues you might encounter and suggestions for how to resolve them.

## Search the Support Knowledge Base

To help you find the answer to your questions quickly, you can search the Tableau Knowledge Base. The Knowledge Base contains troubleshooting techniques you can use to fix issues, describes known issues that have been resolved, and provides answers to frequently asked questions.

1. To search for troubleshooting articles, go to [Knowledge Base](https://www.tableau.com/support/knowledgebase).
2. Type in a description.
3. On the Support page, choose Knowledge Base from the Source tab.

![A form with fields for filtering results by product, version, source, and topic.](/tableau/current/en-us/desktopdeploy/en-us/Img/desktop_deploy_kb_choose.png)

## Repair an installation (Windows only)

A repair of an installation is the process of installing a new build of the same version over the existing installation. Repairing an installation keeps the software in a working state by overwriting changed files and reinstalling missing files.

To run a repair of an installation:

1. Go to Control Panel > Programs \> Programs and Features.
2. Select Tableau program from the list.
3. Right click Uninstall/Change.
4. In the Modify Setup window that appears, click Repair, and allow the repair process to finish.

## Create an installation log

If you are working with Tableau Support, they may request log files from your installation. Tableau Desktop or Tableau Prep Builder can keep a log of the installation process. Logging is on by default for the Tableau installer for both Windows and Mac. By default, the log files are stored in the user's temporary folder (the location specified in the `%temp%` environment variable) for Windows and in `/private/var/log` for the Mac. It's a good idea to keep the log files for the installation process to help you troubleshoot in case anything goes wrong. If so, you can review the log file and search for entries that include `Error` or `Fail` to help you spot the problem.

**Note:** When logging at the `DEBUG` level, full environment information is gathered when Tableau starts. This means that if you have any sensitive information in an environment variable, it may be included in a log. Logging at the default `INFO` level only gathers safe environment information.

If you want to change the location or name of the log files, or if you're not sure if logging is enabled, complete the following steps. Logging must be turned on before you start installation.

1. Download the installer (`.exe` file).
2. Open a command window as an administrator.
3. Navigate to the directory where you downloaded the installer file.
4. Run the following command:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Replace `_installer_` with the name of the Tableau installer file and replace `_log_file_path_and_name_` with the path and name of the file where you want the installation log file to be saved.
    
    For example:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Troubleshoot internet errors

Tableau Desktop and Tableau Prep Builder require certain firewall and proxy settings to load map views, to load web pages, and to process license requests. If you encounter one of the following errors, the administrator for the organization's network needs to make changes to the network web proxy and firewall configuration settings.

- The licensing process requests offline activation.
- Map views appear blank in Tableau Desktop.
- Web pages in dashboards fail to load.
- The online map can't be loaded.

For information about how to configure internet access for Tableau Desktop, see [Required Addresses, Proxies, and Ports](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_proxy.htm)

## Resolve memory errors

If Tableau runs out of memory on the computer, it displays an out-of-memory error. The following factors can impact memory when using Tableau Desktop or Tableau Prep Builder.

- The Tableau Desktop version.
    
    - If you install 64-bit Tableau Desktop on a 64-bit Windows operating system, Tableau can access up to 8 TB of system memory.
- The size and type of data you're analyzing. For example, a large crosstab with many columns and millions of rows of values, or a view that shows many marks, can quickly exhaust memory.
- Other applications running on the computer.
- The operating system on the computer.

### Possible resolutions

To address out-of-memory issues, consider upgrading your operating system or Tableau version to a 64-bit computer. This lets Tableau access a larger amount of system memory.

You can also review the data in your workbooks and how you're aggregating that data when you display it in views. Instead of displaying many rows of values, which might require lots of scrolling to review the data, consider displaying summary data. Tableau Desktop is more effective and uses less memory when the data in the view presents the bigger picture, and instead allows you and others to drill down into specific areas to view the details.

For more information about how to optimize your workbook performance, see [Optimize Workbook Performance](https://help.tableau.com/current/pro/desktop/en-us/help.htm#performance_tips.htm) in the Tableau Help.

## Troubleshoot installing Tableau Desktop Free Edition

If you install Tableau Desktop Free Edition on a computer that previously had a licensed version of Tableau Desktop installed and using login-based license management (LBLM), you may not see the "Use Tableau for free" option after you install. If this is the case, you can disable LBLM on the computer and the option should display.

## Troubleshoot opening or saving files on a Dell computer (Tableau Desktop only)

If you installed Tableau Desktop on a Dell computer and that computer has an older version of the Dell Backup and Recovery (DBAR) application installed, Tableau might close unexpectedly when you try to open or save a workbook or try to access a data source. This is because the Dell Backup and Recovery software interferes with the open and save operations for the 64-bit version of Tableau Desktop. For information about how to resolve this issue, see the [Error "Tableau has stopped working" Opening or Saving a File on a Dell Computer](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell) article in the Tableau Knowledge Base.

## Troubleshoot maintenance updates (Tableau Desktop only)

Tableau provides maintenance updates at regular intervals for all currently supported versions of Tableau Desktop. The following table lists reasons why maintenance updates might not be installed on a specific installed version of Tableau Desktop.

<table class="simple-table">
                        <tbody>
                            <tr>
                                <th>Reason</th>
                                <th>Description</th>
                                <th>Resolution</th>
                            </tr>
                            <tr>
                                <td>Your product maintenance might have expired.</td>
                                <td>You can elect to purchase support and maintenance services to have ongoing access to product updates, technical support and so on, but this service must be renewed.
</td>
                                <td>For information about how to renew your product maintenance, see the <a href="https://www.tableau.com/support/product-renewal-faqs" target="_blank">Product Renewal FAQs</a> on the Tableau website.</td>
                            </tr>
                            <tr>
                                <td>The maintenance date for your product key is not up to date.</td>
                                <td>If you know that your maintenance services are current, you might need to update the maintenance expiration date for your product key.</td>
                                <td>
                        To refresh the  product key with the date that your current maintenance period expires, open <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> and select <span class="uicontrol">Help</span> &gt; <span class="uicontrol">Manage Product Keys</span>.
                        <p>Select the product key and then click <span class="uicontrol">Refresh</span>. Close and restart <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>If this doesn't resolve the issue or if the Maintenance date is not correct, contact Tableau Support.</p></td>
                            </tr>
                            <tr>
                                <td>There is a delay between the maintenance release and the prompt to update.</td>
                                <td>There can be several days' delay between when a maintenance release first becomes available and when it is available through the product update process. This gives users and administrators time to evaluate and test the release in their environment before installing it.</td>
                                <td>If you don't want to wait for the automatic product updates process, you can sign in to the Tableau <a href="http://customer.tableau.com/" target="_blank">Customer Portal</a> to download the latest maintenance release. For information about how to download products, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Install From the User Interface</a> in this guide.</td>
                            </tr>
                            <tr>
                                <td>Product updates are turned off.</td>
                                <td>
                        As a user or as an administrator, you can  turn off automatic product updates. Doing this enables you to control when product updates are distributed to the  computers.
Turning this option off disables the <span class="uicontrol">Enable Automatic Product Updates</span> menu option. It also disables the <span class="uicontrol">Check for Product Updates</span> menu option.</td>
                                <td>
                                If you're a user, open <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, go to <span class="uicontrol">Help</span> &gt; <span class="uicontrol">Settings and Performance</span>, and clear the check mark next to <span class="uicontrol">Enable Automatic Product Updates</span> Then restart Tableau. If your administrator has turned off product updates for your instance of <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, this option is not available.

                                <p>If you're an administrator, turn product updates on or off for your users. For details, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_product_updates_admin.htm" class="xref">Control Product Updates for Tableau Desktop</a> in this guide.</p></td>
                            </tr>
                            <tr>
                                <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> is still open on the computer.</td>
                                <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> checks for updates only at startup. </td>
                                <td>Exit and restart <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. When <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> restarts, it checks for product updates.</td>
                            </tr>
                            <tr>
                                <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> can't contact the Tableau product update server.</td>
                                <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> must be able to access the TableauAutoUpdate.xml file to check for product updates.</td>
                                <td>Make sure that the computer can access TableauAutoUpdate.xml file and that the file doesn't contain an error message instead of the Tableau update information. For details, see <a href="https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_product_updates_admin.htm" class="xref">Control Product Updates for Tableau Desktop</a> in this guide.</td>
                            </tr>
                        </tbody>
                    </table>