---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ef181dabb682ef001adf0e8876370aa67c780bde31158ababe0bd0e3fcd6fe4
title: Monitor and Review Scan Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_monitor_scanjob.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_monitor_scanjob.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee82bfc83044bc61bc929d446403aa3d43a08606be7771ca4d34d958607ebdd2
description: Monitor discovery progress and review scan results with scan jobs. Each scan job tracks the execution of a discovery target and provides detailed visibility into discovered assets, scan duration, and completion status. Use the scan job details to verify discovery coverage and ensure that your CMDB data remains accurate and up to date.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Monitor and Review Scan Jobs

Monitor discovery progress and review scan results with scan jobs. Each scan job tracks the execution of a discovery target and provides detailed visibility into discovered assets, scan duration, and completion status. Use the scan job details to verify discovery coverage and ensure that your CMDB data remains accurate and up to date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

Scan jobs are created automatically when discovery targets run. Each scan job record captures key information about the scan’s execution and outcome. From the Scan Jobs page, you can review job progress, analyze discovered assets, and refresh scan results for the most recent updates.

Key Sections in a Scan Job Record

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20802e75">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20802e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e75 ">Host Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e78 ">Shows a high-level summary of the scan, including total resources discovered,
              categorized asset types, and counts for successful or failed discoveries. Use this
              section to quickly understand scan completeness and success rate.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e75 ">Scan Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e78 ">Provides in-depth details about the scan, such as target name, probe type,
              start and end times, scan duration, credentials used, frequency, and discovery
              activity. Search the scan details for a specific
              target by its IP address or host name. Review this information to
              trace scan performance or troubleshoot issues.</td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e75 ">Discovered Assets </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20802e78 ">
              <p>Lists the assets identified during the scan. Use the tabs on the page to view
                specific information about discovered assets:</p>
              <ul>
                <li><strong class="uicontrol">All</strong> lists every discovered asset.</li>

                <li><strong class="uicontrol">New</strong> lists assets identified for the first time.</li>

                <li><strong class="uicontrol">Updated</strong> lists assets with data changes from the
                  previous scans.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The **Refresh** option retrieves the latest scan data and updates the page with the most current results. Use this option to confirm post-scan updates after data processing completes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_tip.png)

Tip If a scan fails, returns incomplete data, or doesn’t discover the expected assets, start with the scan job details to identify the affected target and probe. If the cause isn’t clear, review the Discovery Application logs. For guidance on resolving connectivity, authentication, and access issues and locating the relevant log files, see [Troubleshoot Agentless Discovery Scans](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_troubleshoot_agentless_scans.htm&release=264.0.0&type=5 "Resolve target connectivity, authentication, and access issues to restore agentless discovery coverage and keep CMDB data current. Review scan job details and Discovery Application logs to identify where a scan stopped and apply the appropriate resolution.").