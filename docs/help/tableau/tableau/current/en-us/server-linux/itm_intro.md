---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39638e040094f07dab5e6fefd30d9e9a8b9b33abebc490e390e6f743f714f7bd
title: About Advanced Management
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcc2cac404a1e05f7f3e4fd8f76d8fa1a92db660360bc604e99b70d9c309c7e5
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# About Tableau Advanced Management on Tableau Server

**Important:** As of September 16, 2024, Advanced Management is no longer available as an independent add-on option. Advanced Management capabilities are only available if you previously purchased Advanced Management, or if you purchase certain license editions: Tableau Enterprise, Tableau Cloud+, or Tableau+ Bundle (available for Tableau Cloud), or Tableau Enterprise or Tableau Server+ (available for Tableau Server).

Tableau Advanced Management is a collection of features for  Tableau Server which provide enhanced security, manageability, and scalability capabilities. The Advanced Management capabilities are available to you if you have Tableau Enterprise.

**Note:** Tableau Advanced Management includes several Tableau Server features and two separately installed tools: Tableau Content Migration Tool and the Tableau Resource Monitoring Tool. For more information, see the [feature table](#feature_table) later in this topic.

## Advanced Management Licensing Requirements

Advanced Management is licensed on a per Deployment basis on Tableau Server, which may be User-Based or Core-Based. A Deployment includes a licensed production Tableau Server installation and two licensed non-production Tableau Server installations that support the production installation. For more information on Deployment, see the [EULA Documentation](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- Advanced Management can only be activated on a licensed Tableau Server Deployment. This means that your Tableau Server must be first activated with a valid key that is either User-Based or Core-Based, before applying the Advanced Management product key. For more information on how to acquire the Advanced Management capabilities and get the product key, contact your account manager.
- When the product key is active and enabled, you can use all the features that are included in Advanced Management.
- When the Advanced Management product key is removed or deactivated, you will no longer be able to use the features that require a valid Advanced Management license. Any associated data will not be deleted. Each feature might have slight differences on what happens when the license expires. For more information on the individual features use the links in the table below.

The following table lists the features that are included and require a valid Advanced Management license:

<table style="width: 100%;" class="table--plain">
                        <colgroup><col>
                        <col>
                        </colgroup><thead>
                            <tr>
                                <th>Feature</th>
                                <th>Description</th>
                                <th>Requirements to use the feature</th>
                                <th>Version </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/rmt-intro.htm" class="xref">About Tableau Resource Monitoring Tool</a>
                                </td>
                                <td>Provides a comprehensive look at the health of <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. With the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> you can identify  issues that cause slow load times, extract failures, and other critical issues and can help you proactively address the issues that impact end user experience. </td>
                                <td> The installation of <span class="mc-variable Variables.ProductName variable">Tableau Server</span> that you are monitoring must have an  <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </td>
                                <td>
                                    <p>Available in 2019.3 and later. </p>
                                    <p>Linux support was introduced in version 2020.4.</p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/cmt-intro.htm" class="xref">About Tableau Content Migration Tool</a>
                                </td>
                                <td>The <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> provides an easy way to copy or migrate content between Tableau Server projects, sites and deployments. You can do this between projects on separate Tableau Server installations (for instance, between a development instance of Tableau Server and a production instance of Tableau Server), or between projects on a single Tableau Server installation.</td>
                                <td>
                                    <ul>
                                        <li>Both the source Tableau Server (Server that you are moving the content from) and the target Tableau Server (Server that you are moving the content to) must have  a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </li>
                                        <li>The Content Migration Tool must be installed on a version of Microsoft Windows that supports .NET 4.6.1 (Windows 7 or later, Windows Server 2008R2 or later).</li>
                                    </ul>
                                </td>
                                <td>Available in version 2019.3 and later.</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/activity_log_overview.htm" class="xref">Activity Log</a>
                                </td>
                                <td>
						The Activity Log writes log events to the vizportal logs folder on the local hard drive for further analysis and auditing.				</td>
                                <td>
                                    <p>The Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license.</p>
                                </td>
                                <td>Available in version 2022.3 and later.
						</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/server_external_repo.htm" class="xref">Tableau Server External Repository</a>
                                </td>
                                <td>Allows you to  deploy Tableau Server Repository external to Tableau Server. The Tableau Server Repository is a PostgreSQL database that stores data about all user interactions, extract refreshes, and more. </td>
                                <td>The Tableau Server that is using an external repository must have a <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license.</td>
                                <td>
                                    <p>Available in version 2019.3 and later.</p>
                                    <p>- AWS supported on Tableau Server version 2019.3 and later.</p>
                                    <p>- Azure supported on Tableau Server version 2020.4 and later. </p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/server_node_roles.htm" class="xref"> Workload Management through Node Roles</a>
                                </td>
                                <td>Using node roles, you can configure where certain types of workloads are processed on your Tableau Server installation. The node roles features allows you to dedicate and scale resources to specific workloads (ex: extract refreshes, subscriptions). 
</td>
                                <td>The Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license.</td>
                                <td>Available in version 2019.3 and later.</td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/security_kms.htm" class="xref">Tableau Server Key Management System</a>
                                </td>
                                <td>Gives you additional functionality to configure Tableau Server to use AWS as the KMS for extract encryption.</td>
                                <td>Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </td>
                                <td>
                                    <p>Available in version 2019.3 and later. </p>
                                    <p>- AWS supported on Tableau Server version 2019.3 and later.</p>
                                    <p>- Azure supported on Tableau Server version 2021.1 and later. </p>
                                </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/server_external_filestore_storage.htm" class="xref">Tableau Server External File Store</a>
                                </td>
                                <td>Allows you to use network attached storage(NAS) as your File Store. This removes the need to run File Store locally on your Tableau Server</td>
                                <td>Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </td>
                                <td>Available in version 2020.1 and later.</td>
                            </tr>
                            <tr>
                                <td>Tableau Backgrounder Resource Limits</td>
                                <td>The Tableau Server Resource Limits Manager tracks backgrounder resource usage in relation to the set resource limits to make sure the resource limits are applied correctly.</td>
                                <td>Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </td>
                                <td>Available in version 2022.1 and later. </td>
                            </tr>
                            <tr>
                                <td><a href="https://help.tableau.com/current/server-linux/en-us/server_tsig_overview.htm" class="xref">Tableau Server Independent Gateway</a>
                                </td>
                                <td>Tableau Server Independent Gateway allows you to install a Tableau Server-managed reverse proxy on a separate computer. Install Independent Gateway in your DMZ to provide security for your Server installation and all your data.  The Independent Gateway can be used in a variety of configurations, and can be scaled to meet your client connection demands. </td>
                                <td>Tableau Server must have a valid <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </td>
                                <td>Available in version 2022.1 and later.</td>
                            </tr>
                        </tbody>
                    </table>

## Activating the Advanced Management product key

The Advanced Management license is applied to a Tableau Server Installation and can be used for both User-Based and Core-Based installations.

Here is a quick overview of how you can activate Advanced Management on your Tableau Server Installation.

Use the TSM web interface

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850
2. Click **Licensing** on the **Configuration** tab. Click **Activate License**.
3. Enter or paste your Advanced Management product key and click **Activate**.
4. On the **Register** page, enter your registration information and click **Register**.
5. Follow the prompts and restart Tableau Server after registration is complete.
    
    **Note:** If this is a new Tableau Server installation, and you apply an Advanced Management Key before you apply the Tableau Server product key, you will see an error. You may however, continue the installation and apply the Tableau Server product key using the same steps described above.

Use the TSM CLI

1. Open a command prompt as administrator on a node in the Tableau Server cluster.
2. Run the following command with your Advanced Management product key to activate the license:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Note:** If this is a new Tableau Server installation, run the command twice, first with the Tableau Server product key and then with an Advanced Management product key.
3. Apply the changes and restart the Server:
    
    `tsm pending-changes apply`

### Who can do this

Only Server Administrators can activate Advanced Management license keys.

## Other articles in this section