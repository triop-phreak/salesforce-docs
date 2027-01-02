---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef718f26a4c09f745e043f388ba1342bdea7045a4850f6a58ac8c667195a33a8
title: Tableau Server Processes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/processes.md
canonical_url: https://help.tableau.com/current/server/en-us/processes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9bf14cb3606ca738f1f6a8b9f7e4bb3fe5b39ab6ef21acd610008e23384f22c
description: Understand and configure Tableau Server processes and their placement on nodes.
---
[Skip to main content](#main-content)

# Tableau Server Processes

This topic describes the options for setting the process configuration. To configure Tableau Server processes, you need to specify which processes and how many instances should run on each node. You do this using the [tsm topology set-process](https://help.tableau.com/current/server/en-us/cli_topology_tsm.htm#TSMSetProcess) command. For more information, see [Changing the number of processes on a node](https://help.tableau.com/current/server/en-us/config_nodes.htm#ChangeProcessCount).

Looking for Tableau Server on Linux? See [Process Reference](https://help.tableau.com/current/server-linux/en-us/processes.htm "Opens topic in a new browser tab").

Except where explicitly noted in the table below, applying changes in processes will stop Tableau Server if it is running when you apply those changes. After changes are applied, Tableau Server is returned to the state it was in before process configuration, so if the server was running, it will be restarted.

**Important**: Your process topology will depend on your organizational needs.

## Licensed processes

Some of the processes that are installed as a part of Tableau Server are "licensed" processes. Licensed processes need a valid Tableau Server license in order to run. Other processes that are installed as a part of Tableau Server are not tied to a valid license. This has the following impact:

- Every licensed process needs to regularly contact the Tableau Server License Manager service that runs on the initial Tableau Server computer to verify they are licensed. If they cannot confirm there is a valid license, for example, if the initial node is not available, the process will not run and Tableau Server may not function properly or reliably.
- If you have a core-based Tableau Server license, the cores on any node with a licensed process will count against the total count of licensed cores.
    
    **Note:** If you have Data Management and a core-based license, you will need to understand how the licensed processes will count against the total count of licensed cores that come with each license. For more information, see [License Data Management](https://help.tableau.com/current/server/en-us/dm_license.htm).

The "Licensed" column in the table below identifies those processes that require a valid license, and which impact the count of cores in core-based licenses.

<table class="simple-table">
                    <colgroup><col style="width: 14.5%;">
                    <col style="width: 15%;">
                    <col style="width: 25%;">
                    <col style="width: 35.5%;">
                    <col style="width: 10%;">
                    </colgroup><tbody>
                        <tr>
                            <td colspan="5"><strong>Tableau Server Processes </strong> These processes have a status of <code>running</code> when Tableau Server is running, and <code>stopped </code>when Tableau Server is stopped.</td>
                        </tr>
                        <tr>
                            <td><strong>Name shown in</strong> <code>tsm status -v</code></td>
                            <td><strong>Name used with</strong> <code>tsm topology set-process</code></td>
                            <td><strong>Purpose</strong>
                            </td>
                            <td><strong>Notes</strong>
                            </td>
                            <td><strong>Licensed</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>Analytics Extensions Microservice</td>
                            <td><code>analyticsextensions</code>
                            </td>
                            <td>The Analytics Extensions Microservice supports a set of functions to pass expressions to analytics extensions for integration with R, Python, and Einstein Discovery.</td>
                            <td>
                        Automatically installed on any node where Application Server (VizPortal) is installed.
                    </td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_application-server.htm">Application Server</a>
                            </td>
                            <td><code>vizportal</code>
                            </td>
                            <td>
                        The Application Server (VizPortal) handles the web application, REST API calls, and supports browsing and searching.
                        </td>
                            <td>
                        When Application Server is installed, Data Engine is also installed, unless the node already has an instance of Data Engine.

                        <p>When the first instance of Application Server is installed on a node, the Interactive Container Service is also installed.                    </p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td>Ask Data</td>
                            <td>Cannot be configured manually.</td>
                            <td>The Ask Data service is used by the Ask Data feature.</td>
                            <td>Runs automatically on all nodes where Data Server is running.</td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>Authentication
                        <p>Added: 2022.1</p></td>
                            <td>Cannot be configured manually.</td>
                            <td>The Authentication service handles the  identity migration process and identity pools.
                        <p>After the identity migration process is complete and as part of identity pools management, the Authentication service is responsible for the following:</p><ul><li>Searching for a user identity in the appropriate Identity Service table, using the returned  universal unique identifier (UUID) to query the legacy system_user  table and find the appropriate system user, and then granting them a user session, which completes the authentication workflow. </li><li>Importing immutable user identifiers and additional user attributes when the configured identity store is external (AD or LDAP).</li></ul></td>
                            <td>Status for this process is only available through tsm CLI.
                        <p>Identity migration must be complete and the Identity Service turned on to set up and user identity pools. For more information,  see <a href="https://help.tableau.com/current/server/en-us/identity_migration.htm" class="xref">About the Identity Migration</a> and <a href="https://help.tableau.com/current/server/en-us/identity_pools.htm" class="xref">Provision and Authenticate Users Using Identity Pools</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_backgrounder.htm">Backgrounder</a>
                            </td>
                            <td><code>backgrounder</code>
                            </td>
                            <td>
                        The Backgrounder runs server tasks, including extract refreshes, subscriptions, ‘Run Now’ tasks, and tasks initiated from tabcmd.
                        </td>
                            <td>
                        
                        When Backgrounder is installed, Data Engine is also installed, unless the node already has an instance of Data Engine.
                        <p>Backgrounder is a single-threaded process. You can add more instances of backgrounder to a node to expand the capacity of the node to run jobs in parallel.</p><p>In most situations you can increase or decrease the number of backgrounder instances on an existing node of a running server without causing a stop and restart the server.
                        The exception is when you have Data Management licensed and you add the first instance of backgrounder to a node or remove the last instance of backgrounder from the node. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_hot_topo.htm" class="xref">Tableau Server Dynamic Topology Changes</a>.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_cache-server.htm">Cache Server</a>
                            </td>
                            <td><code>cacheserver</code>
                            </td>
                            <td>
                        The Cache Server is a query cache distributed and shared across the server cluster. This in-memory cache speeds user experience across many scenarios. VizQL server, backgrounder, and data server (and application server to a lesser extent) make cache requests to the cache server on behalf of users or jobs.
                        </td>
                            <td>
                        
                     The cache is single-threaded, so if you need better performance you should run additional instances of cache server. 
                        <p>We recommend you install no more than a maximum of six cache server instances, limiting each node to no more than two. Our testing indicates that installing more than a total of six cache server instances in a Tableau Server installation provides no improvement, and could have a negative impact on performance. </p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>Cluster Controller</td>
                            <td><code>clustercontroller</code>
                            </td>
                            <td>
                        The Cluster Controller is responsible for monitoring various components, detecting failures, and running failover when needed.
                        </td>
                            <td>Automatically installed on every node.</td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_collections-service.htm">Collections</a>
                                <p>Added: 2021.2.0</p>
                            </td>
                            <td><code>collections</code>
                            </td>
                            <td>
                        The Collections service provides meta data for the collections and favorites features.</td>
                            <td>
                        The Collections service is installed on the first node where the Application (vizportal) is installed. 
                        <p>For high availability, we recommend you install an instance of the Collections service on every node that has an instance of the Application Server installed. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_collections-service.htm" class="xref">Tableau Server Collections Service</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>
                        Connection Pooling
                        <p>Added: 2023.1.0</p></td>
                            <td>&nbsp;</td>
                            <td>
                        
                        The Connection Pooling service is intended to offer an option for pooling database connections to the repository. 
                    </td>
                            <td>
                        
                        The Connection Pooling service is installed on the every node in a disabled state. It cannot be enabled except in TSM. 
                        <p>It should <strong>not </strong>be enabled except by instructions from Tableau Support.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_content-exploration.htm">Content Exploration</a>
                                <p>Added: 2021.1.0</p>
                            </td>
                            <td><code>contentexploration</code>
                            </td>
                            <td>The Content Exploration service extends search and browse capabilities for Tableau Server. It also depends on Index and Search Server to do its operations.</td>
                            <td>
                        The Content Exploration service is installed on the initial node. <br><p>For high availability, we recommend you install an instance of the Content Exploration service on every node that has Application Server installed. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_content-exploration.htm" class="xref">Tableau Server Content Exploration Service</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/data_engine2_intro.htm">Data Engine</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        The Data Engine creates data extracts and processes queries.
                        </td>
                            <td>
                        Automatically installed when you install File Store, VizQL Server, Application Server (VizPortal), Data Server, Prep Flow Authoring, or Backgrounder.
                        <p><strong>Note:</strong> When File Store is configured externally, Data Engine is no longer installed with File Store. For more information see <a href="https://help.tableau.com/current/server/en-us/server_external_filestore_storage.htm" class="xref">Tableau Server External File Store</a>.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td>
                        Data Profiling
                        <p>Added:&nbsp;2021.4.0</p></td>
                            <td><code>dataprofiling</code>
                            </td>
                            <td>
                        The Data Profiling service handles column profiling requests for the Virtual Connection editor.
                        </td>
                            <td>
                        
                        
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_data-server.htm">Data Server</a>
                            </td>
                            <td><code>dataserver</code>
                            </td>
                            <td>
                        The Data Server manages connections to Tableau Server data sources.
                        </td>
                            <td>When Data Server is installed, Data Engine is also installed, unless the node already has an instance of Data Engine.</td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td> <a href="https://help.tableau.com/current/server/en-us/server_process_data-source_service.htm">Data Source Properties</a><p>Added: 2020.1.0</p></td>
                            <td><code>tdsservice</code>
                            </td>
                            <td>The Data Source Properties service provides published data source metadata to client services like Ask Data.</td>
                            <td>Data Source Properties is added by default on the initial node. A Tableau Server installation must include at least one instance. For performance reasons, we recommend installing the Data Source Properties service on any node that has Application Server (VizPortal) installed. </td>
                            <td>No
                    </td>
                        </tr>
                        <tr>
                            <td>
                        Data Stories <p>Added: 2023.1.0</p><p>Retired: 2025.1.0. In this and later versions the service is not installed.</p></td>
                            <td>&nbsp;</td>
                            <td>The Data Stories service handles the analytical engine that powers the Data Stories dashboard extension.</td>
                            <td>Data Stories is automatically added to every node of the Tableau Server installation. It cannot be configured manually.</td>
                            <td>No
                    </td>
                        </tr>
                        <tr>
                            <td>
                        Elastic Server
                        <p>Added: 2019.1 </p><p>Removed: 2022.1</p><p>Starting in version 2022.1 Index and Search Server is used instead. </p></td>
                            <td><code>elasticserver</code>
                            </td>
                            <td>Elastic Server is used by Ask Data to index  data and by Content Exploration service to index searchable content. </td>
                            <td>
                        Elastic Server processes can be running on more than one node in a cluster. Optionally, they can be moved to any node. It is recommended to have an odd number of Elastic Server processes running.
                        <p> The Elastic Server heap size can be configured by using the <code>elasticserver.vmopts</code> TSM configuration option. For more information, see <a href="https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm" class="xref">tsm&nbsp;configuration set Options</a>. </p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>
                        Extract Service
                        <p>Added:&nbsp;2021.4.0</p><p>Retired: 2023.3.0. In this and later versions, Virtual Connections are handled by Backgrounder.</p></td>
                            <td><code>extractservice</code>
                            </td>
                            <td>
                        The Extract service manages extracts of Virtual Connections.
                        </td>
                            <td>
                       
                        
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_filestore.htm">File Store</a>
                            </td>
                            <td><code>filestore</code>
                            </td>
                            <td>
                        
                        File Store can be configured to run locally on Tableau Server or externally using SAN or NAS storage.
                        <p>When configured locally: The File Store automatically replicates extracts across Data Engine nodes.
                        </p></td>
                            <td>
                        When File Store is installed, Data Engine is also installed, unless the node already has an instance of Data Engine or if File Store is configured externally.
                    </td>
                            <td>
                                <p>Local File Store: No</p>
                                <p>External File Store: Requires <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> license. </p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_gateway.htm">Gateway</a>
                            </td>
                            <td><code>gateway</code>
                            </td>
                            <td>
                        The Gateway is a web server that handles all requests to Tableau Server from browsers, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, and other clients.
                        </td>
                            <td>
                        Required on any node with an instance of VizQL Server, Vizportal, or Tableau Prep Flow Authoring.                     </td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_index-and-search.htm" class="xref">Index and Search Server</a>
                                <p>Added: 2022.1</p>
                            </td>
                            <td><code>indexandsearchserver</code>
                            </td>
                            <td>
                        Index and Search Server is based on AWS  OpenSearch. Tableau uses the search capability of Open Search to index data for Ask Data and the Content Exploration service. 
                        <p>This server process is the replacement for Elastic Server which is no longer used in version 2022.1 and later. </p><p>As of version 2023.3.0, this process replaces Search and Browse.</p></td>
                            <td>
                        Index and Search Server can be configured on more than one node in a cluster. 
                        <p>We recommended  an odd number of Index and Search Server processes running in total.
On Tableau Server Clusters that have 3 or more nodes, we recommend that you configure Index and Search Server on at least three different nodes. <br>The Index and Search Server heap size can be configured by using the <code>tsm set configuration</code> command with the <code>indexandsearchserver.vmopts</code> option.  For more information, see <a href="https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm" class="xref">tsm&nbsp;configuration set Options</a>.

</p></td>
                            <td>No </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_internal-data-source_service.htm">Internal Data Source Properties</a>
                                <p>Added : 2020.1.0</p>
                            </td>
                            <td><code>tdsnativeservice</code>
                                <p>Cannot be configured manually.
                    </p>
                            </td>
                            <td>
                        The Internal Data Source Properties service is an internal service that only communicates with the Data Source Properties service.
</td>
                            <td>One instance of Internal Data Source Properties is automatically  configured on each node that has an instance of Data Source Properties on it.<br><br></td>
                            <td>No
                    </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_messaging_service.htm">Messaging Service</a>
                                <p>Added: 2019.4.0</p>
                            </td>
                            <td><code>activemqserver</code>
                            </td>
                            <td>
                        The Messaging Service is used to support communication between microservices in Tableau Server.</td>
                            <td>
                        Automatically installed on initial node when you install Tableau Server.
One instance of the service is required.    <p>On multi-node installations of Tableau Server, you can move the Messaging Service to a different node. In version 2020.1 you can add a second instance of the Messaging Service on an additional node to provide some redundancy (in 2019.4 you cannot configure more than one instance in a cluster). For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_messaging_service.htm" class="xref">Tableau Server Messaging Service</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_metrics.htm">Metrics Service</a>
                                <p>Added: 2020.2.0</p>
                                <p>Retired: 2024.2</p>
                            </td>
                            <td><code>metrics</code>
                            </td>
                            <td>
                        The Metrics Service is responsible for reading and writing Metric data  in Tableau Server.</td>
                            <td>Automatically installed on initial node with a single instance when you install Tableau Server.
One instance of the service is required. 
                        <p>You can add additional instances as necessary .</p><p>We recommend at least one instance of the Metrics service on each node in a multi-node installation of Tableau Server. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_metrics.htm" class="xref">Tableau Server Metrics Service</a>. </p><p>(The legacy Metrics feature was retired in February 2024 for Tableau Cloud and  in Tableau Server version 2024.2. For more information, see <a href="https://help.tableau.com/current/online/en-us/metrics_create.htm">Create and Troubleshoot Metrics (Retired)</a>.)</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>
                        Minerva Service
                        <p>Added:&nbsp;2021.4.0</p></td>
                            <td><code>minerva</code>
                            </td>
                            <td>
                        The Minerva service executes queries to Virtual Connections.
                        </td>
                            <td>
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td>
                        NonRelational Storage Service
                        <p>Added:&nbsp;2023.1.0</p><p>Retired: 2024.1.0</p><p><strong>Note:</strong> The service appears in the CLI in versions 2023.x but is non-functional.</p></td>
                            <td><code>nrs</code>
                            </td>
                            <td>
                        
                        The NonRelational Storage service is a microservice managed and used internally by other Tableau services.
                    </td>
                            <td>
                        Automatically installed on the initial node of Tableau Server. This service cannot be managed by system administrators.
                    </td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>
                        Virtual Connections Service
                        <p>Added:&nbsp;2021.4.0</p></td>
                            <td><code>publishedconnections</code>
                            </td>
                            <td>
                        The Virtual Connections service handles queries to Virtual Connections.
                        </td>
                            <td>
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td>
                        Query Gateway Microservice
                        <p>Added:&nbsp;2021.4.0</p></td>
                            <td><code>querygateway</code>
                            </td>
                            <td>
                        The Query Gateway Microservice routes queries to the appropriate microservice, depending on the query type and source.
                        </td>
                            <td>
                       
                        
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td>
                        Query Policy Service
                        <p>Added:&nbsp;2021.4.0</p><p>Retired: 2023.3.0</p></td>
                            <td><code>querypolicy</code>
                            </td>
                            <td>
                        The Query Policy service provides information about Data Policies when processing queries.
                        </td>
                            <td>
                        Only installed when you have a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license. Then, automatically installed on any node where Backgrounder is installed.
                    </td>
                            <td>Yes - Requires a <span class="mc-variable Variables.DM_sku variable">Data Management</span> license</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_repository.htm">Repository</a>
                            </td>
                            <td><code>pgsql</code>
                            </td>
                            <td>
                        The PostgreSQL repository is the main database for Tableau Server. It stores workbook and user metadata.
When Tableau Catalog (or Tableau Metadata API) is enabled, the repository stores   Tableau content and external assets metadata.    </td>
                            <td>
                        You are limited to a maximum of two instances of the repository in a cluster, and must have at least three nodes in the cluster to add a second repository instance.
                        <p>&nbsp;</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process-resource-limits-manager.htm">Resource Limits Manager</a>
                                <p>Added in: 2022.1</p>
                            </td>
                            <td><code>"Resource&nbsp;Limits Manager"</code>
                            </td>
                            <td>The Tableau Server Resource Limits Manager tracks backgrounder resource usage in relation to the set resource limits to make sure the resource limits are applied correctly.  
</td>
                            <td>The Resource Limits Manager is automatically and by default installed on the Initial node of Tableau Server.  We do not recommend adding more processes or configuring this on additional nodes of the Tableau Server.  </td>
                            <td>
                                <p>No</p>
                                <p>Requires <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_saml-service.htm">SAML Service</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        The SAML Service acts as a proxy between Tableau Server and SAML Identity Providers (IdPs).</td>
                            <td>
                        Automatically installed on each node where you install Tableau Server.
                        <p>Shows a status of <code>stopped </code>in output of <code>tsm status -v</code> unless site SAML&nbsp;is enabled.</p><p>You cannot configure the SAML Service manually.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_search-n-browse.htm">Search And Browse</a>
                                <p>Retired: 2023.3.0</p>
                            </td>
                            <td><code>searchserver</code>
                            </td>
                            <td>
                        The Search and Browse service handles fast search, filter, retrieval, and display of content metadata on the server.
                        </td>
                            <td>
                        Beginning in version 2022.3.0, Search and Browse is no longer used.  The Index and Search Server completely replaces this. Beginning in version 2023.3.0, it is no longer installed.
                        <p><strong>Note:</strong> If you are running Tableau Server version 2022.3 or 2023.1, you <em>should not configure more than one instance of Search and Browse</em> for any installation. Configuring more than one instance can, in rare cases, result in stability issues.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_prep_conductor.htm">Tableau Prep Conductor</a>
                            </td>
                            <td><code>flowprocessor</code>
                            </td>
                            <td>The Tableau Prep Conductor runs flows and processes flows for ingestion by Data Catalog. It leverages the scheduling and tracking functionality of Tableau Server so you can automate running flows to update the flow output.
                    </td>
                            <td>By default, it is automatically enabled on a node where backgrounder is enabled. If the node role is set to exclude flows, then Tableau Prep Conductor is not installed on that node. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_node_roles.htm" class="xref"> Workload Management through Node Roles</a>. Starting in 2020.4 <span class="mc-variable Variables.DM_sku variable">Data Management</span> is not needed to enable this process on Tableau Server.
                    </td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_prep_flow_authoring.htm">Tableau Prep Flow Authoring</a>
                                <p>Added in version 2020.4.</p>
                            </td>
                            <td><code>floweditor</code>
                            </td>
                            <td>
						Provides the interactive Prep Flow experience in the browser.
					</td>
                            <td>
						When Tableau Prep Flow Authoring (<code>floweditor</code>) is installed, Data Engine, Tableau Prep Flow Service (<code>flowqueryservice</code>), and Gateway are also installed, unless the node already has an instance of each of those.
					</td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td>
                        Tableau Prep Minerva Service<p>Added as Tableau Prep Flow Service in version 2020.4 and renamed in version 2021.2.</p></td>
                            <td><code>flowminerva</code>
                                <p>Note: previously <code>flowqueryservice</code></p>
                            </td>
                            <td>
						Used by Tableau Prep Flow Authoring (<code>floweditor</code>) for querying datasources.
					</td>
                            <td>
						By default, it is automatically enabled on a node where Tableau Prep Flow Authoring (<code>floweditor</code>) is enabled.
					</td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_statistical_service.htm">Tableau Statistical Service</a>
                                <p>Added: 2022.1</p>
                                <p>Retired:&nbsp;2023.3</p>
                            </td>
                            <td><code>statsservice</code>
                            </td>
                            <td>The Tableau Statistical Service manages the statistical engine for Explain Data and predictive modeling functions.</td>
                            <td>
                        Automatically installed on any node where VizQL is installed.

                        <p>For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_statistical_service.htm" class="xref">Tableau Statistical Service</a>.
</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_vizdata-service.htm" class="xref">Tableau Server VizData Service</a>
                                <p>Added: 2024.2</p>
                            </td>
                            <td><code>vizdataservice</code>
                            </td>
                            <td>The VizData Service manages connections to published data sources on Tableau Server.
                        </td>
                            <td>
                        
                        One or more instances of VizData Service are installed on the initial node in a fresh install.
The number of instances is determined by available resources.
                        <p>
                        When upgrading to 2024.2.3, an instance of VizData Service is installed for every instance of Data Server.
</p><p><strong>Note:</strong> As of 2024.2.3, at least one instance of VizData Service is required for an installation of Tableau Server.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_vizdata-native-service.htm" class="xref">Tableau Server VizData Native Service</a>
                                <p>Added: 2024.2</p>
                            </td>
                            <td><code>vizdatanativeservice</code>
                            </td>
                            <td>The VizData Native Service communicates with the VizData Service on Tableau Server.
                        </td>
                            <td>An instance of VizData Native Service is automatically added for each instance of VizData Service.</td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_vizql-data-service.htm" class="xref">Tableau Server VizQL Data Service</a>
                                <p>Added: 2025.1</p>
                            </td>
                            <td><code>vizqldataservice</code>
                            </td>
                            <td>The VizQL Data Service is a standard HTTP service that provides APIs to access published data sources in Tableau through programmatic queries.                         </td>
                            <td>
                        
                        Automatically installed on any node where VizData Service is installed.
						<p><strong>Note:</strong> The VizQL Data Service is only available through programatic access using the API. For information about the VizQL Data Service API, see the <a href="https://help.tableau.com/current/api/vizql-data-service/en-us/index.html" target="_blank" title="link to VDS API reference">VizQL Data Service API Reference</a>.</p><p>The Service will show in the TSM&nbsp;UI unless it has been turned off. To turn it off you must set the instances to 0, then set the feature flag to "false." For more information, see: <a href="https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#vizqldataservice_feature" class="xref">features.VizqlDataServiceDeployWithTsm</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_vizql-server.htm">VizQL Server</a>
                            </td>
                            <td><code>vizqlserver</code>
                            </td>
                            <td>
                        The VizQL Server loads and renders views, computes and executes queries.
                        </td>
                            <td>When VizQL Server is installed, Gateway and Data Engine are also installed, unless the node already has an instance of Gateway and Data Engine.
                        <p>In most situations you can change the number of VizQL instances on an existing node of a running server without causing a stop and restart the server.
                        An exception is if you are adding VizQL to an existing node that did not previously have VizQL or any other process that also installs Gateway and Data Engine. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_hot_topo.htm" class="xref">Tableau Server Dynamic Topology Changes</a>.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/en-us/server_process_waii_service.htm" class="xref">Tableau Server WAII Service</a>
                                </p>
                                <p>Added: 2026.3.0</p>
                            </td>
                            <td><code>waiiservice</code>
                            </td>
                            <td>The WAII Service supports the Tableau Agent in Dashboard feature.                         </td>
                            <td>
                        
                        Automatically installed on the initial node but can be moved to another node in multi-node installations. If you have a multi-node installation we recommend you install this service on a different node than the Administration Controller service due to the amount of resources the WAII service uses. Plan on 64gb of memory for the service. We also recommend you install the WAII service on the same node as the Hyper HBI service.
						<p>The Service will show in the TSM&nbsp;UI but cannot be enabled unless your server has a Server+ license.  For more information about Server+, see <a href="https://help.tableau.com/current/server/en-us/tab_server_plus_features.htm" class="xref">About Tableau Server+</a>. For information about Tableau Agent in Dashboards, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm" target="_blank">Tableau Agent in Dashboards</a> in the Tableau Web Authoring Help..</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_hyper-hbi.htm" class="xref">Hyper HBI Service</a>
                                <p>Added: 2026.3.0</p>
                            </td>
                            <td><code>hyperhbi</code>
                            </td>
                            <td>The Hyper HBI Service  supports the Tableau Agent in Dashboard feature.                         </td>
                            <td>
                        
                        Automatically installed on the initial node but can be moved to another node in multi-node installations. If you have a multi-node installation we recommend you install Hyper HBI on a different node than the Tableau Administration Controller service due to the amount of resources the Hyper HBI service uses. We also recommend you install the WAII service on the same node as the Hyper HBI service.
						<p>The Service will show in the TSM&nbsp;UI but cannot be enabled unless your server has a Server+ license.  For more information about Server+, see <a href="https://help.tableau.com/current/server/en-us/tab_server_plus_features.htm" class="xref">About Tableau Server+</a>. For information about Tableau Agent in Dashboards, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm" target="_blank">Tableau Agent in Dashboards</a> in the Tableau Web Authoring Help.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_insights.htm" class="xref">Insights Service</a>
                                <p>Added: 2026.3.0</p>
                            </td>
                            <td><code>insightsservice</code>
                            </td>
                            <td>The Insights Service  supports the Tableau Agent in Dashboards feature.                         </td>
                            <td>
                        
                        Automatically installed on the initial node but can be moved to another node in multi-node installations.  Install the Insights Service on the same node or nodes as the Time Series Service.
Both of these services must be located on the same node or nodes as Vizql Data Service.<p>The service will show in the TSM&nbsp;UI but cannot be enabled unless your server has a Server+ license. For more information about Server+, see <a href="https://help.tableau.com/current/server/en-us/tab_server_plus_features.htm" class="xref">About Tableau Server+</a>. For information about Tableau Agent in Dashboards, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm" target="_blank">Tableau Agent in Dashboards</a> in the Tableau Web Authoring Help.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_timeseries.htm" class="xref">Time Series Service</a>
                                <p>Added: 2026.3.0</p>
                            </td>
                            <td><code>timeseriesservice</code>
                            </td>
                            <td>The Time Series Service  supports the Tableau Agent in Dashboards feature. </td>
                            <td>
                        
                        Automatically installed on the initial node but can be moved to another node in multi-node installations.  Install the Insights Service on the same node or nodes as the Time Series Service.
Both of these services must be located on the same node or nodes as Vizql Data Service.<p>The service will show in the TSM&nbsp;UI but cannot be enabled unless your server has a Server+ license.  For more information about Server+, see <a href="https://help.tableau.com/current/server/en-us/tab_server_plus_features.htm" class="xref">About Tableau Server+</a>. For information about Tableau Agent in Dashboards, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm" target="_blank">Tableau Agent in Dashboards</a> in the Tableau Web Authoring Help.</p></td>
                            <td>Yes</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Web Content Snapshot Service</p>
                                <p>Added: 2026.3.1</p>
                            </td>
                            <td><code>webcontentsnapsvc</code>
                            </td>
                            <td>The Web Content Snapshot Service generates image exports of views that contain web-rendered content that legacy export can’t capture. The service loads the view with a server client and captures a snapshot image.</td>
                            <td>One instance runs by default. Each node can be configured to run an instance of this service. Set the instances to 0 to turn off the service and use only legacy exports.
<br><br>The service follows your organization’s network policies and firewall settings.</td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td colspan="5">
                                <p colspan="5"><strong>Tableau Microservice Container Processes</strong> These processes are automatically added when  the first instance of Backgrounder or Application Server is added to a node. If all instances of Backgrounder or Application Server are removed from a node, the microservice container process is also removed.</p>
                                <p colspan="5">Container status depends on the status of the microservices within the container. If all microservices are running, the container process has a status of  <code>running</code>. If all microservices are stopped, the container process status is <code>error</code>. If one or more microservices is running while others are not, the container service has a status of <code>degraded</code>. For more information, see <a href="https://help.tableau.com/current/server/en-us/server_process_container.htm" class="xref">Tableau Server Microservice Containers</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_container.htm">Interactive Microservice Container</a>
                            </td>
                            <td>&nbsp;</td>
                            <td>Container process for internal Tableau Server microservices that are bundled together for ease of deployment and scalability purposes.  </td>
                            <td>These containers and the microservices they contain cannot be manually configured. The microservices may change over time.</td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_container.htm">Non-Interactive Microservice Container</a>
                            </td>
                            <td><code>noninteractive</code>
                            </td>
                            <td>Container process for internal Tableau Server microservices that are bundled together for ease of deployment and scalability purposes. </td>
                            <td>These containers and the microservices they contain cannot be manually configured. The microservices may change over time.</td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td colspan="5"><strong>Tableau Services Manager (TSM) Processes </strong> These processes have a status of <code>running</code> once TSM has been initialized, and remain running even when Tableau Server is stopped.</td>
                        </tr>
                        <tr>
                            <td>
                        Activation Service
                        <p>Added in version 2021.1</p></td>
                            <td>Cannot be configured manually.</td>
                            <td>The Activation Service, also known as the authorization-to-run service (ATR), enables you to activate Tableau Server without running out of licenses. It provides short-term leases of configurable duration until the product key expires.</td>
                            <td>
                        Automatically installed on the initial node beginning in versions 2023.1.3, 2022.3.7, 2022.1.15 and later. 
                        <p>In earlier versions, this is automatically installed on the initial node when ATR is enabled.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_admin-agent.htm">Administration Agent
                        </a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        
                        The TSM Agent monitors the Coordination Service for changes to configuration or topology and delivers new configurations to each service (configuration)&nbsp;or deploys new services and removes old ones (topology)
                        </td>
                            <td>
                        Automatically installed on each node where you install Tableau Server.
                        <p>You cannot configure the Administration Agent   manually. </p><p>For more details, see <a href="https://help.tableau.com/current/server/en-us/server_process_admin-agent.htm" class="xref">Tableau Server Administration Agent</a>.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_tsm-admin-controller.htm">Administration Controller</a>
                            </td>
                            <td>
                            Cannot be configured manually, except to move it to another node. For more information, see <a href="https://help.tableau.com/current/server/en-us/distrib_ha_init_node_fail.htm" class="xref">Recover from an Initial Node Failure</a>.
                        </td>
                            <td>
                        The TSM Controller handles requests to TSM and orchestrates configuration and topology changes and workflow across service processes.
The Controller also serves as the REST API&nbsp;endpoint (HTTPS).                   </td>
                            <td>
                        Automatically installed when you install TSM&nbsp;on the initial node.
                        <p>You cannot configure the Administration Controller  manually except to move it to another node. For more information, see <a href="https://help.tableau.com/current/server/en-us/distrib_ha_init_node_fail.htm" class="xref">Recover from an Initial Node Failure</a>. </p><p>For more details, see <a href="https://help.tableau.com/current/server/en-us/server_process_tsm-admin-controller.htm" class="xref">Tableau Server Administration Controller </a></p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_cfs.htm">Client File Service</a> </td>
                            <td><code>clientfileservice</code>
                            </td>
                            <td>The Client File Service (CFS) manages most shared files in a multinode cluster. For example, authentication related certificates, keys, and files (OpenID, mutual SSL, SAML, and Kerberos), and customization files are managed by CFS.</td>
                            <td>
                            
                            
                        
                        Automatically installed on the initial node. No other instances are installed unless you explicitly configure them. See <a href="https://help.tableau.com/current/server/en-us/distrib_cfs.htm" class="xref">Configure Client File Service </a>.
							<p>In multi-node deployments, we recommend you configure an instance of CFS on each of the nodes where you deploy the Coordination Service.                           
                            Redeploying the Coordination Service does not have any impact on CFS.</p><p>CFS does not display in the  Status page or the Configuration page but is visible in the output of the <code>tsm status -v</code> command.</p><p>To view or set instances of CFS, use the <a href="https://help.tableau.com/current/server/en-us/cli_topology_tsm.htm" class="xref">tsm topology</a> command.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_coordination.htm">Coordination Service</a>
                            </td>
                            <td>Cannot be set with <code>tsm topology set-process</code>.</td>
                            <td>
                        
                        The Coordination Service serves as the single source of truth. 
                        </td>
                            <td>
                        
                        Automatically installed on the initial node. No other instances are installed unless you explicitly deploy a new Coordination Service ensemble. For details, see <a href="https://help.tableau.com/current/server/en-us/distrib_ha_zk.htm" class="xref">Deploy a Coordination Service Ensemble </a>.

                        </td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_service-manager.htm">Service Manager</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        
                        The Service Manager</td>
                            <td>
                        Automatically installed on all nodes.
                        <p>You cannot configure the Service Manager   manually.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td>License Manager</td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        The License Manager handles licensing.
                    </td>
                            <td>
                        Automatically installed on the initial node when you install TSM.
                        <p>A single instance of this is installed on a <span class="mc-variable Variables.ProductName variable">Tableau Server</span> cluster. The License Manager process should only be manually configured if the initial node fails. For more information, see <a href="https://help.tableau.com/current/server/en-us/distrib_ha_init_node_fail.htm" class="xref">Recover from an Initial Node Failure</a></p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td colspan="5"><strong>Tableau Server Maintenance Processes </strong> These processes have a status of <code>stopped </code>unless they are actively running to complete a job.</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_tsm-maintenance.htm">Database Maintenance</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        The Database Maintenance service  is responsible for performing maintenance operations on the Tableau Server repository.</td>
                            <td>
                        Automatically installed on each node where you install Tableau Server.
                        <p>Shows a status of <code>stopped </code>in output of <code>tsm status -v</code> unless it is actively performing database maintenance. Maintenance can include updates related to enabling remote access to the repository and changing passwords used to access the repository.</p><p>You cannot configure the Database Maintenance service manually.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_tsm-maintenance.htm">Backup/Restore</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        The Backup and Restore service is responsible for performing backup and restore operations on the data stored in the Tableau Server repository and file store.     </td>
                            <td>
                        Automatically installed on each node where you install Tableau Server.
                        <p>Shows a status of <code>stopped </code>in output of <code>tsm status -v</code> unless it is performing a backup or restore operation.</p><p>You cannot configure the Backup and Restore service manually.</p></td>
                            <td>No</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/en-us/server_process_tsm-maintenance.htm">Site Import/Export</a>
                            </td>
                            <td>Cannot be configured manually.</td>
                            <td>
                        
                        The Site Import and Export service is responsible for migrating Tableau Server sites between server clusters.
                    </td>
                            <td>
                        Automatically installed on each node where you install Tableau Server.
                        <p>Shows a status of <code>stopped </code>in output of <code>tsm status -v</code> unless it is performing an import or export.</p><p>You cannot configure the Site Import and Export service manually.</p></td>
                            <td>No</td>
                        </tr>
                    </tbody>
                </table>

## Process workflow

The Tableau Server processes and how they interact depend on what action or activity is taking place. For example, the processes that are used, and how they interact, differ when you publish a workbook from those used when you sign in using SAML. For some interactive views on process workflow, see the below workbook. This allows you to select a particular workflow and follow it step by step from start to finish.

**Disclaimer**: This workbook is published on Tableau Public and is not maintained by Tableau documentation. We cannot guarantee that it is up-to-date with the latest version of Tableau Server.

## Other articles in this section