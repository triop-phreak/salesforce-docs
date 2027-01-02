---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03a971c0e735720190e45f2343b9b5510a9b1a6e1b34532dae1b4f9628805dec
title: Tableau Prep on the Web
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/prep_web_auth.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/prep_web_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 050214a3a174152e39a14f1bc5fa7c44b12ef44b7e3b704065f57c243be2b0ea
description: Understand Tableau Prep web authoring features and deployment.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Tableau Prep on the Web

_Internet Explorer 11 on Windows and compatibility mode for Internet Explorer is not supported._

Starting in version 2020.4 ,Tableau Prep supports web authoring for flows. Now you can create flows to clean and prepare your data using Tableau Prep Builder, Tableau Server, or Tableau Cloud. You can also manually run flows on the web and the Data Management is not required.

While most of the same Tableau Prep Builder functionality is also supported on the web, there are a few differences when creating and working with your flows.

> [!IMPORTANT]
> 
> To create and edit flows on the web you must have a Creator license. Data Management is only required if you want to run your flows on a schedule using Tableau Prep Conductor or via API. For more information about configuring and using Tableau Prep Conductor, see Tableau Prep Conductor in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_publishserver_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm) help.

## Installation and Deployment

To enable users to create and edit flows on the web, you'll need to configure several settings on your server. For more information about each of these settings, see [Create and Interact with Flows on the Web](https://help.tableau.com/current/server/en-us/web_author_flows.htm).

- **Web Authoring**: Enabled by default, this option controls whether users can create and edit flows on Tableau Server or Tableau Cloud.
- **Run Now**: Controls whether users or only administrators can run flows manually using the Run Now option. The Data Management isn't required to run flows manually on the web.
- **Tableau Prep Conductor**: If Data Management is licensed, enable this option to let users schedule and track flows.
- **Tableau Prep Extensions** (version 2021.2.0 and later): Controls whether users can connect to Einstein Discovery to apply and run predictive models against data in their flow.
- **Autosave**: Enabled by default, this feature automatically saves a user's flow work every few seconds.

On Tableau Server, administrators can fine-tune the configuration of the Tableau Prep Flow Authoring processes. For more information, see [Tableau Prep Flow Authoring](https://help.tableau.com/current/server/en-us/server_process_prep_flow_authoring.htm).

### Sample data and processing limits

To maintain performance while working with flows on the web, limits are applied to the amount of data you can include in a flow.

The following limits apply:

- When connecting to files, the maximum file size is 1GB.
- The data sampling option to include all data is not available. The default sample data limit is 1 million rows. The Tableau Server Administrator can set the data sample limit using TSM. For more information, see [tsm configuration set Options](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#maestroappsettingssamplingmaxrowlimit). In Tableau Cloud, this limit is fixed and cannot be set by the administrator.

For more information about setting your data sample, see [Set your data sample size](https://help.tableau.com/current/prep/en-us/prep_configure_dastaset.htm#set-your-data-sample-size) in the Tableau Prep help.

Need help debugging a slow flow? Try turning on Enable Query Logging from the Help\>Settings and Performance menu. For more information, see [Enable Query Logging](https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging).

## Available features on the web

When you create and edit flows on the web you may notice a few differences in navigation and the availability of certain features. While most features are available across all platforms, some features are limited or not yet supported in Tableau Server or Tableau Cloud. The following table identifies features where differences might apply.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 208px;">
                    <col style="width: 59px;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Feature area</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exceptions</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>
                            </th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>
                            </th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>
                            </th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_connect.htm" target="_blank">Connect to Data</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Some connectors may not be supported on the web. Open the<span class="uicontrol"> Connect</span> pane on your server to see supported connectors.</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_einstein.htm" target="_blank">Build Tableau Prep flows with Tableau Agent</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>Starting in version 2025.2, supported in Tableau Cloud (requires Tableau+), and Tableau Prep Builder when connected to Tableau Cloud  with Tableau Agent turned on.</p>
                                <p>Starting in version 2025.3, supported in Tableau Server and Tableau Prep Builder when connected to Tableau Server with Tableau Agent turned on.</p>
                                <p>For more information see <a href="https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm" target="_blank">Turn On AI in Your Tableau Cloud Site</a> and <a href="https://help.tableau.com/current/server/en-us/sites_gai_server.htm" target="_blank">Turn On AI in Your Tableau Server Site</a>.</p>
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_build_flow.htm" target="_blank">Build and Organize your Flow</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_configure_dastaset.htm#set-your-data-sample-size" target="_blank">Set your data sample size</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">In Tableau Server  the data sample size is subject to limits set by your administrator using a TSM command. In Tableau Cloud, this limit is fixed to 1,048,576 rows and cannot be changed by the administrator.</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_add_input_data.htm#union-files-and-database-tables-in-the-input-step" target="_blank">Union files and database tables in the input step</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Input unions can't be edited or created in Tableau Server or Tableau Cloud. Only in Tableau Prep Builder.</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_clean.htm" target="_blank">Clean and Shape Data</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_explore.htm#copy-field-values-in-the-data-grid" target="_blank">Copy data grid values</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Available in Tableau Prep Builder and Tableau Server starting in version 2022.3 and Tableau Cloud starting in 2022.2 (August)</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_combine.htm" target="_blank">Aggregate, Join, or Union Data</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_scripts.htm" target="_blank">Use R and Python Scripts in your Flow</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Script steps can't be added when creating or editing a flow in Tableau Cloud. This is  currently supported only in Tableau Prep&nbsp;builder and Tableau Server.</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_copy_reuse_steps.htm#create-reusable-flow-steps-version-201932-and-later" target="_blank">Create reusable flow steps</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#automatically-save-your-flows-on-the-web" target="_blank">Automatically save your flows on the web</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Not Applicable</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#automatic-file-recovery" target="_blank">Automatic file recovery</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Not Applicable</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Not Applicable</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging" target="_blank">Enable Query Logging</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#view-flow-output-in-tableau-desktop" target="_blank">View flow output in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#create-an-extract-to-a-file" target="_blank">Create an extract to a file</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#create-an-extract-to-a-microsoft-excel-worksheet" target="_blank">Create an extract to a Microsoft Excel worksheet</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_unavailable.png" alt="A red circle with a diagonal line through it.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/pro/desktop/en-us/customsql.htm" target="_blank">Connect to a Custom SQL Query</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#create-a-published-data-source" target="_blank">Create a published data source</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_save_share.htm#save-flow-output-data--to-external-databases" target="_blank">Save flow output to external databases</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_predictions.htm" target="_blank">Add Einstein Discovery Predictions to your Flow</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_pwa_available.png" alt="A green circle with a white checkmark.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Autosave and working with drafts

When you create or edit flows on the server, your work is automatically saved as a draft every few seconds so that in the event of a crash, or when closing a tab by accident, you don't lose your work.

Drafts are saved to the server and project you are signed into. You can't save or publish a draft to another server, but you can save the flow to another project on that server using the File > Publish As menu option.

![A data preparation flow with sample data, field names, and field values.](/tableau/current/en-us/server-linux/en-us/Img/prep_save_draft1.png)

Draft content can only be seen by you until you publish it. If you publish changes and need to revert them, you can use the Revision History dialog to view and revert to a previously published version. For more information about saving flows on the web, see [Automatically save your flows on the web](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#automatically-save-your-flows-on-the-web).

## Publishing flows on the web

Whether you create a flow from scratch on the web or edit an existing flow, before you can run the flow you'll need to publish it.

- You can only publish draft flows to the same server you are signed into.
- You can publish a draft to a different project using the File menu and selecting Publish As.
- You can embed credentials for your flow's database connections to enable the flow to run without having to manually enter the credentials when the flow runs. If you open the flow to edit it, you'll need to re-enter your credentials.

### Embed credentials

Embedding credentials only applies to running flows on your server. Starting in Tableau Cloud version 2025.2, flow owners can edit their flow in web authoring without having to re-authenticate to all of their database connections if those connections are embedded in the flow or saved to the user profile. If using Tableau Server, you will manually need to enter your credentials when editing a flow connected to a database. Embedding credentials can only be set at the flow level and not at the server or site level.

Do one of the following:

- From the top menu, select File > Connection Credentials > Embed in Published Flow.
    
    ![The File menu showing the Connection Credentials sub menu, Embed in Published Flow to embed your data connection credentials in a flow when it is published.](/tableau/current/en-us/server-linux/en-us/Img/prep_embed_credentials.png)
- When publishing a flow, select the Embed credentials check box. This option shows when you select Publish As to publish the flow to a new project for the first time or when you are editing a flow that was last published by someone else.
    
    ![The Publish Flow As dialog with fields to name and publish a flow, with options for project and embedding credentials.](/tableau/current/en-us/server-linux/en-us/Img/prep_embed_credentials_prompt.png)

### Publish a flow

When you publish your flow, it becomes the current version of the flow and can be run and seen by others who have access to your project. Flows that are never published or flow changes that you make to a draft can only be seen by you until you publish the flow. For more information about flow statuses, see [Automatically save your flows on the web](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#automatically-save-your-flows-on-the-web).

To publish your flow, do one of the following:

- From the top menu, select File > Publish or File > Publish As
    
    ![The File menu on the web highlighting the Publish option to publish a flow.](/tableau/current/en-us/server-linux/en-us/Img/prep_pwa_publish_menu.png)
- From the top bar, click the Publish button or click the drop arrow to select Publish As.
    
    ![The top bar of a Tableau Prep flow on the web showing the Publish and Publish As buttons.](/tableau/current/en-us/server-linux/en-us/Img/prep_pwa_publish.png)

### Who can do this

- Server Administrator, Site Administrator Creator, and Creator allow full connecting and publishing access.
- Creator can perform web authoring tasks.