---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b91a2ebcf7bf9e1607182ad4745f638e2f83aaf36242dc331f5f9ac5a2e1250
title: Monitor Tableau Server Performance with Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ebfbffaee722629aabadce52571b7d951cb737452e06225fcfff6a2adc2aced
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Monitor Tableau Server Performance with Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool makes it easy to detect and resolve health and performance problems within your Tableau Server environments. One instance of the Resource Monitoring Tool can provide a single unified interface for administrators to monitor multiple Tableau Servers.

The Resource Monitoring Tool consists of two components:

- Agent, which collects resource usage and performance recording of interactions on Tableau Server.
- RMT Server, which aggregates and displays this performance data in the form of charts on a web interface.

The Resource Monitoring Tool may not be able to provide information for Tableau Server process that are external:

- External Repository: The process status is not monitored and not included in the chartss
- External File Store: The process status is not monitored and the extract file size information is not tracked. The extract failure and time taken to complete is still available.
- External Gateway: The process status is not monitored and not included in the charts.

## Pre-built Charts

The web interface of the RMT Server has built-in dashboards and charts that can be used to identify performance bottlenecks and issues. These built-in charts and metrics can be found on the **Performance**, **Activity**, and **Content** pages. You can also set up alerts (called **incidents** ) to report outliers or unusual behavior based on thresholds that you configure.

Here is a full list of capabilities that the Resource Monitoring Tool offers to help with monitoring your Tableau Server:

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>Capability</th>
                            <th>Component</th>
                            <th>Where to find it on RMT&nbsp;Server</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/en-us/rmt-incidents-index-incidents.htm">Configuring Incidents/Alerts</a>
                            </td>
                            <td>
                                <ul>
                                    <li>Hardware resources at Tableau Server node and process level.</li>
                                    <li>View load times.</li>
                                    <li>Query times.</li>
                                    <li>Tableau Server node down events.</li>
                                </ul>
                            </td>
                            <td>
                                <p><b>Admin</b> -&gt; <b>Environments</b> -&gt;<b>Edit Environment</b> -&gt; <b>Incidents</b> or <b>Notifications</b> tabs.</p>
                                <ul>
                                    <li>
                                        <p>Use the <b>Incidents</b> tab to configure incident thresholds.</p>
                                    </li>
                                    <li>Use the <b>Notifications</b> tab to configure when and how you want to receive notifications.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/en-us/rmt-performance-charts.htm">Hardware Resources</a>
                            </td>
                            <td>
                                <ul>
                                    <li>CPU
</li>
                                    <li>Memory
</li>
                                    <li>Disk
</li>
                                    <li>Network
</li>
                                </ul>
                            </td>
                            <td>
                                <p>For a high level view, go to <b>Performance</b> -&gt; <b>Select environment</b> -&gt;<b>Environment</b></p>
                                <p>For a more detailed view, go to <b>Performance</b> -&gt; <b>Select environment</b> -&gt; <b>Servers</b></p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server-linux/en-us/rmt-performance-charts.htm">Tableau Server Usage</a>
                            </td>
                            <td>
                                <ul>
                                    <li>Concurrent users
</li>
                                    <li>Aggregated view load times across the server
</li>
                                    <li>Background tasks
<ul><li>Duration, state, and detailed errors for failed tasks.</li><li>Log snippets for failed tasks.
</li></ul></li>
                                    <li>Query details
<ul><li>Duration, state, and query text for long-running or expensive queries.
</li></ul></li>
                                    <li>Log information for:
<ul><li>Individual view load times.
</li><li>VizQL session information.
</li><li>Duration of events during view loads.</li><li>
Query text, load time, and number of rows returned</li><li>
Background tasks and run times. 
</li></ul></li>
                                </ul>
                            </td>
                            <td>
                                <p>Most of this information is on the <b>Environment</b> tab of the performance dashboard. </p>
                                <p><b>Performance</b> -&gt; <b>Select environment</b> -&gt;<b>Environment</b></p>
                                <p>To see query details, go to <b>Activity</b> -&gt; <b>Data Queries</b> and select a query for more details. </p>
                                <p>To see log information, go to <b>Activity</b> -&gt; and make a selection from the list to see more details.
</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Custom Charts

You can also download the data that is used to create the pre-built charts and explore it further in Tableau. For more information, see [Explore Monitoring Data Using Tableau Data Source Files](https://help.tableau.com/current/server-linux/en-us/rmt-tds-files.htm).

## Who can do this

Any Resource Monitoring Tool user can view the charts.

## Other articles in this section