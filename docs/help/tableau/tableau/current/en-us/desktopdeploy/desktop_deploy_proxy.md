---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31bc4b8eb75ffdec2e0afdfef24ff826e1a4f24c193f89011bc33a3c0245955d
title: Required Addresses, Proxies, and Ports
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/desktopdeploy/desktop_deploy_proxy.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50e0a3757e7f202bd433cbcec4195a3ee81daed2bcecb6dcd63e31ed08dbf34a
description: Reference of required internet addresses, proxies, and ports for Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Skip to main content](#main-content)

# Required Addresses, Proxies, and Ports

Tableau uses common ports (80 and 443) to make internet requests. In most cases, the computer where Tableau Desktop or Tableau Prep Builder is installed and the network it is running on are already configured to allow the necessary access.

Beginning with Tableau version 2023.1, Tableau products including Tableau Desktop, Tableau Server, and Tableau Prep Builder support deployments in IPv6 environments.

## Internet address requirements

If Tableau doesn't have direct access to the internet, make sure that the domains listed in the following table are allowed by the proxy server on the computer where Tableau is installed and in the network firewall (if there is one).

<table style="width: 100%;" class="simple-table">
                    <colgroup>
                        <col style="width: 206px;">
                        <col>
                    </colgroup>
                    <tbody>
                        <tr>
                            <th>Product/Component</th>
                            <th>Internet access requirement</th>
                        </tr>
                        <tr>
                            <td>To publish workbooks and data sources to <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span></td>
                            <td>
                                <ul>
                                    <li><code>*online.tableau.com</code>
                                    </li>
                                    <li><code>sso.online.tableau.com</code> </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud<br>Browser access</td>
                            <td>
                                <ul>
                                    <li><code> *.tableau.com</code>
                                    </li>
                                    <li><code> *online.tableau.com</code>
                                    </li>
                                    <li><code>mapsconfig.tableau.com</code> </li>
                                    <li><code>api.mapbox.com</code>
                                    </li>
                                    <li><code> *.cloudfront.net</code> (CDN for Amazon Web Service)</li>
                                    <li>(Optional) <code>*.nr-data.net</code> and <code>*.newrelic.com</code> (App Monitoring for New Relic)</li>
                                </ul>
                                <p><b>Note:</b>&nbsp;From August 2024 to March 2025, Tableau Cloud sites were migrated to Salesforce's <a href="https://help.salesforce.com/s/articleView?id=000388902&amp;type=1" target="_blank">Hyperforce</a>. As a result of the migration, <code>*.akamai</code> CDN is no longer supported.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Login screens at these URLs:</p>
                                <ul>
                                    <li>login.salesforce.com</li>
                                    <li>test.salesforce.com</li>
                                    <li>&lt;yourInstance&gt;.salesforce.com</li>
                                    <li>A <i>My Domain URL</i> without a customized login page (for example, norns.my.salesforce.com)</li>
                                </ul>
                            </td>
                            <td>
                                <p>These domains are used to deliver content in the right frame of your login screen, such as during SSO&nbsp;to Tableau&nbsp;Cloud from <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. If you don't <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&amp;type=5" alt="Salesforce required domains">allow these domains</a>, the right side of a non-customized login page can display page-load errors.
</p>
                                <ul>
                                    <li>*.sfdcstatic.com</li>
                                    <li>secure.eloqua.com</li>
                                    <li>*.google.com</li>
                                    <li>*.doubleclick.net</li>
                                    <li>www.facebook.com</li>
                                    <li>*.google-analytics.com</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Maps</td>
                            <td>                        <ul><li><code>mapsconfig.tableau.com</code> </li><li><code>api.mapbox.com</code> </li></ul></td>
                        </tr>
                        <tr>
                            <td>App Monitoring for New Relic's web analytic platforms</td>
                            <td>
                                <ul>
                                    <li><code>*.nr-data.net</code>
                                    </li>
                                    <li><code>*.newrelic.com</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Licensing and certificate validation</td>
                            <td>Used when activating product keys, registering the product, and signing in to Tableau Cloud.
                        <ul><li><p>atr.licensing.tableau.com:443</p></li><li><p>licensing.tableau.com:443</p></li><li><p>register.tableau.com:443</p></li><li><p>crt.rootca1.amazontrust.com</p></li><li><p>crt.sca0a.amazontrust.com</p></li><li><p>crt.sca1a.amazontrust.com</p></li><li><p>crt.sca2a.amazontrust.com</p></li><li><p>crt.sca3a.amazontrust.com</p></li><li><p>crt.sca4a.amazontrust.com</p></li><li><p>*.digicert.com</p></li><li><p>ocsp.*.amazontrust.com</p></li><li><p>crl.*.amazontrust.com</p></li><li><p>crt.rootg2.amazontrust.com</p></li></ul><p>Requests to the above domains may be on port 80 or 443. Port 80 is used for certificate validation (revocation, certificate chain, etc). Port 443 is used for SSL connections. </p><p>Requests to the<code> ocsp.*.amazontrust.com</code> and <code>crl.*.amazontrust.com</code> domains are managed by Amazon for certificate revocation information. See <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html" target="_blank">ACM certificate characteristics</a> for more information. We recommend that you install the Amazon root certificates in the certificate trust store on the computer running Tableau. To download and install the Amazon root certificates, see <a href="https://www.amazontrust.com/repository/#cas" target="_blank">Certificate Authorities</a> on the Amazon Trust Services web site.</p></td>
                        </tr>
                        <tr>
                            <td>Crash logs</td>
                            <td>
                                <ul>
                                    <li><code>report-issue.tableau.com</code>
                                    </li>
                                    <li>
                                        <p><code>crash-artifacts-747369.s3.amazonaws.com</code>
                                        </p>
                                    </li>
                                    <li>
                                        <p><code>s3-us-west-2-w.amazonaws.com</code>
                                        </p>
                                    </li>
                                    <li>
                                        <p><code>s3-w-a.us-west-2.amazonaws.com</code>
                                        </p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Activate and run Tableau Prep Builder</td>
                            <td>To activate and run Tableau Prep Builder when a secure web proxy is configured:
                        <ul><li><p><b>Windows</b>: In your Local Area Network (LAN) settings, select <span class="uicontrol">Bypass proxy server for local addresses</span>.</p></li><li><p><b>MacOS</b>: In the <span class="uicontrol">Proxies</span> tab, add the IP address <code>127.0.0.1</code> to the excluded local hosts list. For more information, see <a href="https://support.apple.com/guide/mac-help/enter-proxy-server-settings-on-mac-mchlp2591/mac" target="_blank">Bypassing proxy settings</a> in the MacOS User Guide.</p></li></ul></td>
                        </tr>
                        <tr>
                            <td>Registration</td>
                            <td>
                                <p>Required to register Tableau Prep Builder.</p>
                                <ul>
                                    <li><code>register.tableau.com:443</code>
                                    </li>
                                    <li><code>tableau.com:443</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Discover Pane(optional)
                    </td>
                            <td>
                                <ul>
                                    <li><code>https://www.tableau.com</code>
                                    </li>
                                    <li><code>www.google-analytics.com</code>
                                    </li>
                                    <li><code>js-agent.newrelic.com</code>
                                    </li>
                                    <li><code>img.en25.com</code>
                                    </li>
                                    <li><code>galleryapi.tableau.com</code>
                                    </li>
                                </ul>
                                <p>If there is no access to these websites,  the Discover pane won't show correctly on the home page. If access  is disconnected,  the links on the pane will be broken.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Product update</td>
                            <td><code>https://downloads.tableau.com</code>
                                <p>
						 If you have selected "Enable Automatic Product Updates"  in the HELP menu, then <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> connects to downloads.tableau.com while starting up.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Salesforce MFA with Tableau authentication</td>
                            <td>
                                <ul>
                                    <li><code>*.salesforce.com</code>
                                    </li>
                                    <li><code>id.tableau.com</code>
                                    </li>
                                    <li><code>identity.idp.tableau.com</code>
                                    </li>
                                </ul>
                                <p>If multi-factor authentication (MFA) with Tableau authentication (<span class="uicontrol">Tableau with MFA</span>) is enabled for your site and your environment is using proxies that prevent clients from accessing other necessary services. See <a href="https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#safelist" target="_blank">Tableau Cloud IP addresses for data provider authorization.</a></p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td>
                            <td><code>public.tableau.com: 443</code>
                            </td>
                        </tr>
                        <tr>
                            <td>
                        Tableau Studio in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span><p>Installation and  update</p></td>
                            <td><code>https://downloads.tableau.com</code>
                                <p><code>https://files.pythonhosted.org/</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Exchange</td>
                            <td>
                                <p>Required to display listings of Accelerators and dashboard extensions from the Tableau Exchange:</p>
                                <ul>
                                    <li><code>exchange.tableau.com</code>
                                    </li>
                                    <li><code>extensiongallery.tableau.com</code>
                                    </li>
                                </ul>
                                <p>Required to use the data mapper for Accelerators:</p>
                                <ul>
                                    <li><code>data-mapper.tableau.com</code>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Bridge</td>
                            <td>See <a href="https://help.tableau.com/current/online/en-us/to_bridge_security.htm#optional-forward-proxy-filtering">Optional forward proxy filtering</a>. </td>
                        </tr>
                        <tr>
                            <td>Tableau Extensions</td>
                            <td>
                                <p>Required to use Sandboxed dashboard extensions:</p>
                                <p><code>extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>Required to use Tableau-built extensions:</p>
                                <p><code>tableau-extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>Required to use Tableau Trusted Partner-built extensions:</p>
                                <p><code>partner-extensions.tableauusercontent.com: 443</code>
                                </p>
                                <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/dashboard_extensions_server.htm" target="_blank">Manage Dashboard and Viz Extensions in Tableau Server</a>.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Proxy environment support

Tableau Prep Builder can't connect to a server that has an authenticating reverse proxy that lies in front of the server; all authentication must be done through Tableau Server or Tableau Cloud. Also, Tableau Prep Builder doesn't support forward proxies that require authentication. Work with your IT team to allow access to Tableau Server or Tableau Cloud through the proxy without authentication. For information about configuring proxies for Tableau Server, see [Configuring Proxies for Tableau Server.](https://help.tableau.com/current/server/en-us/proxy.htm)

## Maps

If the maps domain or ports are blocked, you can use offline maps instead. For more information, see [Select Background Maps](https://help.tableau.com/current/pro/desktop/en-us/help.htm#maps_mapsources.htm) in the Tableau Help.

## Crash logs

When Tableau Desktop encounters unforeseen circumstances, it might exit unexpectedly. If a crash occurs, log files and dump files are produced to capture detailed information to help Tableau engineers debug the issue. The next time Tableau Desktop is opened, the user is given the option to automatically upload the log and dump files.

However, if you work in an organization that is subject to data privacy regulations, you might not want your users to be able to upload the log and dump files. In those situations you can disable the crash upload prompt from showing. For information about how to disable the crash upload prompt for your users, see [Change Installation Settings after Installation](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm).

## Test internet access

To test whether firewall and proxy settings are configured correctly and whether a computer has the internet access that Tableau needs, try the following links on a computer where Tableau Desktop is installed:

- [Tableau Map Server Json](https://mapsconfig.tableau.com/v1/config.json)
- [Mapbox Json](https://api.mapbox.com/)

If the configuration is working, these links will prompt you to download a json file. However, if you don't get a download prompt or if your test passes only because you manually entered user credentials, you will either need to change the network settings or you users will need to work offline.

## Work offline (Tableau Desktop)

In some cases, if you or an IT administrator is not able to change the web proxy or firewall configuration settings to allow Tableau to access the sites it needs, your users can use Tableau offline. Using Tableau offline means that your must perform product activation using an offline process, and that your users use offline maps for the visualizations that require them.

- For information about how to activate Tableau offline, see [Activate your product offline](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_activate_license.htm#offline) .
- For information about using offline maps, see [Select Background Maps](https://help.tableau.com/current/pro/desktop/en-us/help.htm#maps_mapsources.htm) in the Tableau Help.