---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de518b32b5c1cfa29ff2e0a6e4f663d7b0c822fb5111a2c81e029131e679ead1
title: "Tableau Cloud: Keep Data Fresh"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_keep_data_fresh.md
canonical_url: https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ea0abe4c51dc87b306b10b4ac8fe29801f8a3aab7be1adf8c3ef7928b1a2914
description: Review your data freshness options and the authorized IP addresses that external applications need to access your data.
---
[Skip to main content](#main-content)

# Keep Data Fresh

After you publish workbooks and data sources to Tableau Cloud, you can decide how you want to keep the data current. Options for keeping published data fresh depend on the characteristics of your data sources.

## Data freshness options by data source

The following table lists data freshness options (and exceptions) that are available depending on the data source.

#### Exceptions

- Tableau Cloud does not support connections to any cube-based data source.
- Tableau Cloud does not support published connections that use Kerberos authentication.
- Although you can publish extracts of SAP BW data to Tableau Cloud, refreshes are not supported. The best way to update SAP BW data sources is to republish them.

#### Options

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>Source</th>
                            <th>Publish options</th>
                            <th>Freshness options</th>
                            <th>
                       Authentication
                    </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="background-color: #dcdcdc;" colspan="4">On-premises data (accessible only from a private network)</td>
                        </tr>
                        <tr>
                            <td>
                                <p>File-based data </p>
                                <p>(Excel, .csv, .txt)</p>
                            </td>
                            <td>
                                <p>Extract only</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_sync_local_data.htm">Use Tableau Bridge</a> (recommended)                        </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_desktop.htm">Manual refresh from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_extract_commandline.htm">Automated command-line scripts</a>
                                </p>
                            </td>
                            <td>n/a</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Statistical file</p>
                                <p>(SAS (*.sas7bdat))</p>
                            </td>
                            <td>Extract only</td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_sync_local_data.htm">Use Tableau Bridge</a> (recommended)                        </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_desktop.htm">Manual refresh from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_extract_commandline.htm">Automated command-line scripts</a>
                                </p>
                            </td>
                            <td>n/a</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Data hosted on a cloud platform</p>
                                <p>(For example, Oracle on Amazon RDS)</p>
                            </td>
                            <td>
                                <p>Live connection or extract, depending on database</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_sync_local_data.htm">Use Tableau Bridge</a> (recommended)                        </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_desktop.htm">Manual refresh from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_extract_commandline.htm">Automated command-line scripts</a>
                                </p>
                            </td>
                            <td>
                                <p>Embedded credentials in Tableau Bridge settings</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Relational database&nbsp;</p>
                                <p>(Relational databases that <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> connects to. For example, SQL Server, Oracle, IBM&nbsp;DB2)</p>
                            </td>
                            <td>
                                <p>Live connection or extract, depending on database</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_sync_local_data.htm">Use Tableau Bridge</a> (recommended)                        </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_desktop.htm">Manual refresh from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_refresh_extract_commandline.htm">Automated command-line scripts</a>
                                </p>
                            </td>
                            <td>
                                <p>Embedded credentials in Tableau Bridge settings</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="background-color: #dcdcdc;" colspan="4">Cloud data (accessible from the public internet)</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Data hosted on cloud platforms</p>
                                <p>(See the list of supported platforms in<br><a href="https://help.tableau.com/current/online/en-us/to_connect_live_sql.htm" class="xref">Allow Live Connections to Data Hosted on a Cloud Platform</a></p>
                            </td>
                            <td>
                                <p>Live connection or extract</p>
                            </td>
                            <td>
                                <p>
                                    </p><p>
                        Extracts:</p>
                                    <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                    </p>
                                <p></p>
                            </td>
                            <td>
                                <p>Embedded credentials + <a href="#safelist">IP safe list</a></p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_connections_modify.htm" class="xref">Edit Connections on Tableau Cloud</a>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Salesforce, Google Analytics </p>
                            </td>
                            <td>
                                <p>Extract only</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_fresh_data_saved_credentials.htm" class="xref">Refresh Data Using Saved Credentials</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/en-us/protected_auth.htm" class="xref">OAuth Connections</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Google BigQuery,</p>
                                <p>Google Sheets</p>
                            </td>
                            <td>
                                <p>Live connection or extract</p>
                            </td>
                            <td>
                                <p>Extracts:</p>
                                <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_fresh_data_saved_credentials.htm" class="xref">Refresh Data Using Saved Credentials</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/en-us/protected_auth.htm" class="xref">OAuth Connections</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Cloud (Box, Dropbox, OneDrive, Google Drive) file-based data</p>
                                <p>(Excel, .csv, .txt, .tab, .tsv, .json)</p>
                            </td>
                            <td>
                                <p>Live connection or extract</p>
                            </td>
                            <td>
                                <p>
                        Extracts:</p>
                                <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_fresh_data_saved_credentials.htm" class="xref">Refresh Data Using Saved Credentials</a>
                                </p>
                            </td>
                            <td><a href="https://help.tableau.com/current/online/en-us/protected_auth.htm" class="xref">OAuth Connections</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Anaplan</p>
                                <p>Oracle Eloqua</p>
                                <p>ServiceNow ITSM</p>
                            </td>
                            <td>
                                <p>Extract only</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_fresh_data_saved_credentials.htm" class="xref">Refresh Data Using Saved Credentials</a>
                                </p>
                            </td>
                            <td>
                                <p>Embedded credentials </p>
                                <p><a href="https://help.tableau.com/current/online/en-us/to_connections_modify.htm" class="xref">Edit Connections on Tableau Cloud</a>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Marketo</p>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>Extract only</p>
                            </td>
                            <td>
                                <p><a href="https://help.tableau.com/current/online/en-us/schedule_add.htm#online">Schedule directly on Tableau Cloud</a>
                                </p>
                            </td>
                            <td>
                                <p>Embedded credentials</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Web Data Connectors</p>
                            </td>
                            <td>
                                <p>Extract only</p>
                            </td>
                            <td>
                                <p>For basic user name and password credentials, <a href="https://help.tableau.com/current/online/en-us/qs_refresh_local_data.htm">use Tableau Bridge</a>.</p>
                                <p>For custom (non-basic) user name and password credentials, use the <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> <span class="uicontrol">Refresh From Source</span> command, or
                        <a href="https://help.tableau.com/current/online/en-us/to_refresh_desktop.htm">run a manual refresh from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>.
For more information, see the <a href="https://tableau.github.io/webdataconnector/docs/wdc_authentication" target="_blank">WDC Authentication</a> topic in the Tableau Web Data Connector API Help.                  </p>
                            </td>
                            <td>
                                <p>Tableau&nbsp;Bridge: Embedded credentials</p>
                                <p>Other: n/a</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## IP addresses for data provider authorization

As a security measure, cloud-based data providers might require you to supply authorized IP addresses from which external applications request access to your data. A request from an IP address that is not explicitly approved could be rejected. To ensure live connections you publish to Tableau Cloud remain uninterrupted, add Tableau Cloud to your data provider’s allowlist.

The table below lists [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) IP addresses Tableau Cloud uses based on the pod your site resides on. You can see the pod in the URL that appears after you sign in to Tableau Cloud.

The table below lists IP addresses for each pod. It also lists Hyperforce VPCE IDs to use when your Tableau Cloud data resides in the same region as your Tableau Cloud instance. You can see the pod in the URL that appears after you sign in to Tableau Cloud.

**Notes:**

- In addition to enabling communication over the Tableau Cloud IP range, you might need to enable access over the appropriate database port (for example, 80 or 443) depending on the communication type (HTTP or HTTPS).
- IP addresses are dedicated to and controlled by Salesforce.
- The IP address ranges are listed in Classless Inter-Domain Routing (CIDR) notation.

### IP addresses for Tableau Cloud

Hyperforce IP addresses are added periodically and will require your data provider's allowlist to be updated. Site admins will receive an email notification alerting them when new IP addresses become available.

You can also stay informed of new IP addresses using _one_ or _both_ options:

- **Option 1—periodically review the IP address table below:** At least 30 days before the IP addresses are enabled, the IP address table below is updated.

- **Option 2—automate IP address updates using the JSON text file:** Salesforce recommends that your data provider’s allowlist mirror the [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json) text file at all times by automating the IP address updates. New IP addresses are added to the text file at least 30 days before they’re enabled.
    
    In the text file, the IP address for your pod are listed by the Hyperforce region that your pod resides in. To determine the Hyperforce region, refer to the "Pod" and the associated "Hyperforce Region" columns in the table below. For example, if your pod name is "prod-ca-a", your Hyperforce region is "ca-central-1". In [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json) text file, search for "ca-central-1" for the appropriate IP address to include in your data provider's allowlist.
    
    **Notes:**
    
    - When new IP addresses become available, a new version of the text file that contains both new and existing IP addresses replaces the previous text file.
    - The text file version is indicated by the “createDate” (in UTC).
    - Salesforce recommends that you make a copy of the previous version of the text file for your records.
    - Not all regions will receive new IP addresses at the same time.

#### IP addresses

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    <col style="width: 16%;">
                    </colgroup><tbody>
                        <tr>
                            <th colspan="2">Location</th>
                            <td><b>Hyperforce Region</b>
                            </td>
                            <td style="font-weight: bold;">Pod (<b>Pod Name</b>)</td>
                            <td><b>Pod Time Zone</b>
                            </td>
                            <td><b>IP Address and Range after Hyperforce Migration</b>
                                <p>(Alternatively, search for the Hyperforce region in <a href="https://ip-ranges.salesforce.com/ip-ranges.json" target="_blank">https://ip-ranges.salesforce.com/ip-ranges.json</a>)</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asia Pacific</td>
                            <td>
                                <p>Australia</p>
                            </td>
                            <td>
                                <p>ap-southeast-2</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-a</p>
                            </td>
                            <td>AEDT/AEST </td>
                            <td>
                                <p>141.163.192.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>India</td>
                            <td>ap-south-2</td>
                            <td>prod-in-a</td>
                            <td>UTC</td>
                            <td>141.163.216.0/24</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Indonesia</p>
                            </td>
                            <td>
                                <p>ap-southeast-3</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-c</p>
                            </td>
                            <td>UTC</td>
                            <td>
                                <p>141.163.212.0/24</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Japan</p>
                            </td>
                            <td>
                                <p>ap-northeast-1</p>
                            </td>
                            <td>
                                <p>prod-apnortheast-a</p>
                            </td>
                            <td>JST&nbsp;</td>
                            <td>
                                <p>141.163.208.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Singapore</p>
                            </td>
                            <td>
                                <p>ap-southeast-1</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-b</p>
                            </td>
                            <td>UTC</td>
                            <td>
                                <p>141.163.196.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td>South Korea</td>
                            <td>ap-northeast-2</td>
                            <td>prod-kr-a
</td>
                            <td>UTC</td>
                            <td>141.163.200.0/23</td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td>
                            <td>
                                <p>Quebec</p>
                            </td>
                            <td>
                                <p>ca-central-1</p>
                            </td>
                            <td>
                                <p>prod-ca-a</p>
                            </td>
                            <td>CST/CDT&nbsp;</td>
                            <td>
                                <p>155.226.152.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europe</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Germany</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                            <td>
                                <p>dub01 (DUB01)</p>
                            </td>
                            <td>UTC</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">145.224.208.0/23</td>
                        </tr>
                        <tr>
                            <td>
                                <p>eu-west-1a (EW1A)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>Switzerland</td>
                            <td>eu-central-2</td>
                            <td>prod-ch-a</td>
                            <td>UTC</td>
                            <td>145.224.198.0/24</td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                            <td>
                                <p>eu-west-2</p>
                            </td>
                            <td>
                                <p>prod-uk-a</p>
                            </td>
                            <td>GMT/BST </td>
                            <td>
                                <p>145.224.200.0/23</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">United States - West</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td>
                            <td>
                                <p>10ax (10AX)</p>
                            </td>
                            <td>PST/PDT </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">155.226.128.0/21
</td>
                        </tr>
                        <tr>
                            <td>
                                <p>10ay (10AY)</p>
                            </td>
                            <td>PST/PDT&nbsp;</td>
                        </tr>
                        <tr>
                            <td>
                                <p>10az (10AZ)</p>
                            </td>
                            <td>PST/PDT&nbsp;</td>
                        </tr>
                        <tr>
                            <td>
                                <p>uw2b (UW2B)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-uswest-c</p>
                            </td>
                            <td>PST/PDT </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">United States - East</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td>
                            <td>
                                <p>prod-useast-a</p>
                            </td>
                            <td>UTC</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">155.226.144.0/22
</td>
                        </tr>
                        <tr>
                            <td>
                                <p> prod-useast-b</p>
                            </td>
                            <td>EST/EDT </td>
                        </tr>
                        <tr>
                            <td>
                                <p>us-east-1 (useast-1)</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-c</p>
                            </td>
                            <td>UTC</td>
                        </tr>
                    </tbody>
                </table>

#### About the Hyperforce migration

Between August 2024 and March 2025, Tableau Cloud sites were migrated to Salesforce's [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). This move enhances broader compliance, improves security and privacy, increases regional availability, and ensures future scalability, delivering these benefits more quickly and reliably worldwide.

**Previous IP addresses**

The migration to Hyperforce resulted in a change to Tableau Cloud IP addresses. The old IP addresses are provided below for reference and to assist you in identifying and removing any inactive IP addresses from your data provider's allowlist.

For active IP addresses, see the table [above](#new_ip_addresses).

IP addresses before Hyperforce migration

<table style="width: 100%;" class="simple-table">
                            <colgroup><col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            <col style="width: 16%;">
                            </colgroup><tbody>
                                <tr>
                                    <th colspan="2">Location</th>
                                    <td><b>Hyperforce Region</b>
                                    </td>
                                    <td><b>Pod</b> (<b>Pod Name</b>)</td>
                                    <td><b>IP Address before Hyperforce Migration</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Asia Pacific</td>
                                    <td>
                                        <p>Australia</p>
                                    </td>
                                    <td>
                                        <p>ap-southeast-2</p>
                                    </td>
                                    <td>
                                        <p>prod-apsoutheast-a</p>
                                    </td>
                                    <td>
                                        <p>3.25.37.32/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>Japan</p>
                                    </td>
                                    <td>
                                        <p>ap-northeast-1</p>
                                    </td>
                                    <td>
                                        <p>prod-apnortheast-a</p>
                                    </td>
                                    <td>
                                        <p>18.176.203.96/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td>
                                    <td>
                                        <p>Quebec</p>
                                    </td>
                                    <td>
                                        <p>ca-central-1</p>
                                    </td>
                                    <td>
                                        <p>prod-ca-a</p>
                                    </td>
                                    <td>
                                        <p>3.98.24.208/28

</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">Europe</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">
                                        <p rowspan="2">Germany</p>
                                        <p><b>Note:</b> Formerly Ireland region prior to the Hyperforce migration.</p>
                                    </td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                                    <td>
                                        <p>dub01 (DUB01)
                            </p>
                                    </td>
                                    <td>
                                        <p>	
34.246.74.86
</p>
                                        <p>52.215.158.213</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p> eu-west-1a (EW1A)</p>
                                    </td>
                                    <td>
                                        <p>34.246.62.141</p>
                                        <p>34.246.62.203</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                                    <td>
                                        <p>eu-west-2</p>
                                    </td>
                                    <td>
                                        <p>prod-uk-a</p>
                                    </td>
                                    <td>
                                        <p>18.134.84.240/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">United States - West</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Oregon</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-west-2</td>
                                    <td>
                                        <p>10ax (10AX)</p>
                                    </td>
                                    <td>
                                        <p>34.208.207.197

</p>
                                        <p>52.39.159.250</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>10ay (10AY)</p>
                                    </td>
                                    <td>
                                        <p>34.218.129.202
</p>
                                        <p>52.40.235.24</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>10az (10AZ)</p>
                                    </td>
                                    <td>
                                        <p>34.218.83.207</p>
                                        <p>52.37.252.60</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>us-west-2b (UW2B)</p>
                                    </td>
                                    <td>
                                        <p>	
34.214.85.34
</p>
                                        <p>
34.214.85.244</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">United States - East</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">Virginia</td>
                                    <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="3">us-east-1</td>
                                    <td>
                                        <p>prod-useast-a</p>
                                    </td>
                                    <td>
                                        <p>3.219.176.16/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p> prod-useast-b</p>
                                    </td>
                                    <td>
                                        <p>3.219.176.16/28</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>us-east-1 (useast-1)</p>
                                    </td>
                                    <td>
                                        <p>50.17.26.34</p>
                                        <p>
52.206.162.101</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

### VPCE IDs for Tableau Cloud

After the migration to Hyperforce, some new requirements apply when accessing Tableau Cloud data stored in an Amazon S3 bucket.

When the data is _in the same region_ as your Tableau Cloud instance:

- You _must_ use a VPC endpoint (VPCE) instead of IP source addresses to control access to your S3 data.
    
    VPC endpoints are private connections between a virtual private cloud (VPC) and a resource (your data in S3). Using an endpoint is a better solution because an IP address can change over time.

When the S3 bucket is _in a different region_ than the Tableau Cloud site:

- You need to use the IP addresses to control access to the S3 bucket.

This applies to both the S3 connector and the Snowflake connector when the Snowflake instance is on AWS in the same region as the Pod and [Internal stage protection is enabled](https://docs.snowflake.com/en/user-guide/network-policies#protecting-internal-stages-on-aws "link to Snowflake documentation about protecting internal stages on AWS") in the Snowflake instance.

#### IP addresses and VPCE IDs

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 16%;">
                    <col style="width: 14%;">
                    <col style="width: 14%;">
                    <col style="width: 16%;">
                    <col style="width: 20%;">
                    </colgroup><tbody>
                        <tr>
                            <th colspan="2">Location</th>
                            <td><b>Hyperforce Region</b>
                            </td>
                            <td style="font-weight: bold;">Pod (<b>Pod Name</b>)</td>
                            <td><b>IP Address and Range / VPCE ID </b>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asia Pacific</td>
                            <td>
                                <p>Australia</p>
                            </td>
                            <td>
                                <p>ap-southeast-2</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-a</p>
                            </td>
                            <td>
                                <p>141.163.192.0/23<br><br>vpce-071ca855ea8cc1154</p>
                            </td>
                        </tr>
                        <tr>
                            <td>India</td>
                            <td>ap-south-2</td>
                            <td>prod-in-a</td>
                            <td>
                                <p>141.163.216.0/24</p>
                                <p>vpce-02e14aeeeccOa2eef</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Indonesia</p>
                            </td>
                            <td>
                                <p>ap-southeast-3</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-c</p>
                            </td>
                            <td>
                                <p>141.163.212.0/24<br><br>vpce-05825e2ebed977018</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Japan</p>
                            </td>
                            <td>
                                <p>ap-northeast-1</p>
                            </td>
                            <td>
                                <p>prod-apnortheast-a</p>
                            </td>
                            <td>
                                <p>141.163.208.0/23<br><br>vpce-045516807606e4738</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Singapore</p>
                            </td>
                            <td>
                                <p>ap-southeast-1</p>
                            </td>
                            <td>
                                <p>prod-apsoutheast-b</p>
                            </td>
                            <td>
                                <p>141.163.196.0/23<br><br>vpce-0c47ba2622417575b</p>
                            </td>
                        </tr>
                        <tr>
                            <td>South Korea</td>
                            <td>ap-northeast-2</td>
                            <td>prod-kr-a
</td>
                            <td>
                                <p>141.163.200.0/23</p>
                                <p>vpce-053ebbbe86f5411ca</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canada</td>
                            <td>
                                <p>Quebec</p>
                            </td>
                            <td>
                                <p>ca-central-1</p>
                            </td>
                            <td>
                                <p>prod-ca-a</p>
                            </td>
                            <td>
                                <p>155.226.152.0/23<br><br>vpce-0fd4bd6f2f928fcf7</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europe</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Germany</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td>
                            <td>
                                <p>dub01 (DUB01)</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">145.224.208.0/23<br><br>vpce-091ff41bc3686e6e8</td>
                        </tr>
                        <tr>
                            <td>
                                <p>eu-west-1a (EW1A)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Switzerland</td>
                            <td>eu-central-2</td>
                            <td>prod-ch-a</td>
                            <td>
                                <p>145.224.198.0/24</p>
                                <p>vpce-0fbf9d552ffbb6be2</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">UK</td>
                            <td>
                                <p>eu-west-2</p>
                            </td>
                            <td>
                                <p>prod-uk-a</p>
                            </td>
                            <td>
                                <p>145.224.200.0/23<br><br>vpce-0101caa470966f49d</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">United States - West</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregon</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td>
                            <td>
                                <p>10ax (10AX)</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">155.226.128.0/21
 <br><br>vpce-090a7c76e361d5013 </td>
                        </tr>
                        <tr>
                            <td>
                                <p>10ay (10AY)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>10az (10AZ)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>uw2b (UW2B)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-uswest-c</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">United States - East</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td>
                            <td>
                                <p>prod-useast-a</p>
                            </td>
                            <td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">155.226.144.0/22
<br><br>vpce-0ea40e596e16259d1</td>
                        </tr>
                        <tr>
                            <td>
                                <p> prod-useast-b</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>us-east-1 (useast-1)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>prod-useast-c</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Bridge connections to Tableau Cloud

To facilitate connections between on-premises data and Tableau Cloud, Tableau Bridge uses common port 443 to make outbound requests to Tableau Cloud. For more information, see [Network access](https://help.tableau.com/current/online/en-us/to_bridge_install.htm#network-access) section in the Install Tableau Bridge topic.

## See also

- [Manage Data](https://help.tableau.com/current/online/en-us/to_publish.htm)
- [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/online/mac/en-us/help.htm#publish_datasources_about.htm) (Tableau Help)
- [Notify Owners When Extract Refreshes Fail](https://help.tableau.com/current/online/en-us/to_refresh_enable_emails.htm)
- [Edit Connections on Tableau Cloud](https://help.tableau.com/current/online/en-us/to_connections_modify.htm)