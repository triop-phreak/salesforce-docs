---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8fbd1094baadddbbda4de90584ed2940ce52fb71ae081ac6d7568c8204e6893
title: RMT Default Installation Permissions
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/rmt-install-perms.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/rmt-install-perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83620dc18e413bba88613d699dda43042fdb393211e02281cf7f0aff72fef7c2
description: Understand default installation permissions for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Default Installation Permissions - Tableau Resource Monitoring Tool

The following topic provides the default permissions set on various system accounts or groups during installation. If your environment or organization requires you to use non-default accounts, this helps you determine what permissions are necessary for Resource Monitoring Tool (RMT) to function properly.

**Note:** Resource Monitoring Tool (RMT) server and agent are not Federal Information Processing Standard (FIPS) 140-2 compliant, and will not function properly on operating systems running with FIPS mode enabled.  

## Windows installations

By default Tableau Resource Monitoring Tool creates these accounts when installed:

- NT SERVICE\\TableauResourceMonitoringTool
- NT SERVICE\\TableauResourceMonitoringToolPostgreSQL
- NT SERVICE\\TableauResourceMonitoringToolRabbitMQ

If you want or need to use other accounts in place of the default accounts, you can specify these after installation using the `rmt-admin` command line utility. For details, see [rmtadmin Command Line Utility](https://help.tableau.com/v0.0/server-linux/en-us/rmt-admin-cmdline.htm#rmtadmin-service-setup) .

The permissions used by these default service accounts are shown below, as well as the minimum required permissions. Your service accounts should match the minimum permissions or the default permissions:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Service Account</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Resource</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Default permissions</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Required minimum permissions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool Master</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Application files
                                <p><code>Tableau Resource Monitoring Tool\master</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Full  control: read, write, execute, modify</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Log directories and files
                                <p><code>Tableau Resource Monitoring Tool\master\logs</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Full  control: read, write, execute, modify</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Read, write</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Configuration directory
                                <p><code>Tableau Resource Monitoring Tool\master\config</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Full  control: read, write, execute, modify</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool PostgreSQL</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Application directory
                                <p><code>Tableau Resource Monitoring Tool\prerequisites\postgresql&lt;nn&gt;</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full  control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full  control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Data directory</p>
                                    <p><code>Tableau Resource Monitoring Tool\data\postgresql&lt;nn&gt;</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full  control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Full  control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                            Logs directory
                            <p><code>Tableau\Tableau Resource Monitoring Tool\master\logs\pgsql</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full  control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Read, write .</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool RabbitMQ</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Data directory</p>
                                    <p><code>Tableau Resource Monitoring Tool\data\rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full  control: read, write, execute, modify </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Application files</p>
                                    <p><code>Tableau Resource Monitoring Tool\prerequisites\rabbitmq</code>
                                    </p>
                                    <p><code>Tableau Resource Monitoring Tool\prerequisites\erlang</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"> Full control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Log files</p>
                                    <p><code>Tableau Resource Monitoring Tool\master\logs\rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Read, write</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool Agent</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Application files</p>
                                    <p><code>Tableau Resource Monitoring Tool\agent</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full control: read, write, execute, modify </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Full control</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Log directory and files</p>
                                    <p><code>Tableau Resource Monitoring Tool\agent\logs</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Full  control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Read</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>Configuration directory </p>
                                    <p><code>Tableau Resource Monitoring Tool\agent\config</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Full control: read, write, execute, modify</td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Full control</td>
                            </tr>
                        </tbody>
                    </table>

## Linux installations

By default Tableau Resource Monitoring Tool creates certain accounts when installed. If you want or need to use groups and users in place of the defaults, you can specify these after installation using the `rmt-admin` command line utility. For details, see [rmtadmin Command Line Utility](https://help.tableau.com/v0.0/server-linux/en-us/rmt-admin-cmdline.htm#rmtadmin-service-setup) .

The default permissions used by these service accounts are shown below. Your permissions should match these permissions:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Service Account</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Resource</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">permissions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool Master</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Application files
                                <p><code>/var/opt/tableau/tabrmt/master</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner - Full permissions (read, write, execute)
                                            <p>Group - read, write, execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Log directories and files
                                <p><code>/var/opt/tableau/tabrmt/master/logs</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - read, write, execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Configuration directory
                                <p><code>/var/opt/tableau/tabrmt/master/config</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - read, write, execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool PostgreSQL</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                Application directory
                                <p><code>/opt/tableau/tabrmt/prerequisites/postgresql13</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner - Full permissions (read, write, execute)
                                            <p>Group - read, execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Service directory</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/pg_*</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - none</p><p>Others - none</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Data directory</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - read, write, execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Logs directory</p>
                                    <p><code>/var/opt/tableau/tabrmt/master/logs/pgsql</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - read, write, execute</p><p>Others - execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                            Other directories under the PostgreSQL directory not mentioned above                                            <p><code>/var/opt/tableau/tabrmt/data/postgresql13/&lt;not mentioned above&gt;</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - read, write                                            <p>Group - none</p><p>Others - none</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/postgresql13/base</code>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/global</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group - none</p><p>Others - none</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/postgresql13/certificates</code>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner - Full permissions (read, write, execute)
                                            <p>Group -  Full permissions (read, write, execute)</p><p>Others - execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool RabbitMQ</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Data directory</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Application files</p>
                                    <p><code>/var/opt/tableau/tabrmt/rabbitmq/prerequisites/rabbitmq</code>
                                    </p>
                                    <p><code>/var/opt/tableau/tabrmt/rabbitmq/prerequisites/erlang</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read,execute</p><p>Others - read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Log files</p>
                                    <p><code>/var/opt/tableau/tabrmt/master/logs/rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others -  execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Other directories (under <code>/rabbitmq</code> directory)</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq/certificates</code>
                                    </p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq/mnesia</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others -  execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/rabbitmq/&lt;other than mentioned&gt;</code>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner -   read, execute                                            <p>Group -  read, execute</p><p>Others -  none</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool Agent</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Application files</p>
                                    <p><code>/var/opt/tableau/tabrmt/agent</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others -  read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>Log directory and files</p>
                                    <p><code>/var/opt/tableau/tabrmt/agent/logs</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                            Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others -  read, execute</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>Configuration directory </p>
                                    <p><code>/var/opt/tableau/tabrmt/agent/config</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                            Owner -   Full permissions (read, write, execute)
                                            <p>Group -  read, write, and execute</p><p>Others -  read, execute</p></td>
                            </tr>
                        </tbody>
                    </table>

### Who can do this

To do all the steps described above you need be an admin on the machine that you are installing Resource Monitoring Tool, and be a Tableau Server Administrator.