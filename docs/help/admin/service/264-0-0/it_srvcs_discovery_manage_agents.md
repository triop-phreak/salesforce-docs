---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbccad577f6b5178d423fb399d72b31de1226e528dafde4db911db1a5f01f85a
title: Manage Discovery Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_manage_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_manage_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9dbb23624ea509c094aa5418474896db458083350979ed9ad5f907841908bf
description: Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Manage Discovery Agents

Monitor and configure discovery agents from a single page to keep asset data current and your Configuration Management Database (CMDB) synchronized. Review installed agents, set how often they report, and uninstall agents that are no longer required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

The following table describes the key features available to manage agents:

 
| Feature | Description |
| --- | --- |
| Agents List | Shows all devices where discovery agents are installed. Includes details such as host name, operating system, version, last scanned time, last check-in, and status. Use this list to monitor connected agents and verify installation status across environments. |
| Agent Settings | Configure how often discovery agents scan and send updates to CMDB. Use this option to adjust scan frequency based on how frequently your assets change. Shorter intervals provide near real-time updates whereas longer intervals reduce network load. |

## View Discovery Agent Logs

When an agent isn't reporting as expected, review its local discovery log to investigate the issue. Open a terminal on the device where the agent is installed and run the command for its operating system. On Windows, use PowerShell.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50409e122">Operating System</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50409e125">Command</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e122 ">Windows</td>

            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e125 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Get-Content "C:\Program Files\Salesforce\Discovery Agent\logs\logs.txt" -Wait -Tail 100</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e122 ">macOS</td>

            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e125 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>tail -f /Applications/SalesforceDiscoveryAgent.app/Contents/logs/logs.txt</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operating System" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e122 ">Linux</td>

            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d50409e125 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>sudo tail -f /opt/salesforce-discovery-agent/logs/logs.txt</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

The commands show recent log entries and continue to show new entries as they're written. The Windows command initially shows the last 100 lines. To stop viewing new entries, press Ctrl+C.