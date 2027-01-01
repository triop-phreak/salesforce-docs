---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03e40e145ec0b7f26d6667516409132e101acc38368e7346b4364287b0e5fdb7
title: Monitor Device Detailed Health Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_devicehealthdetails_monitor_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_devicehealthdetails_monitor_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a92c63dd8842464fbac669f762a63491e3232a149d3fa76c7f5a5042253138c5
description: By default a few components are added to the Monitor Device Health Dashboard components.
products:
  - Consumer Goods
release: "264"
---
# Monitor Device Detailed Health Dashboard

By default a few components are added to the Monitor Device Health Dashboard components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Components of Monitor Device Detailed Health">
      <caption>Components of Monitor Device Detailed Health</caption>
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6845e74">Component</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6845e77">Embedded report</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6845e80">Details shown</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e74 ">First Sync of the Day Average Duration and Records Downloaded</td>

          <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e77 ">FSOD Average Duration</td>

          <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e80 ">
            <ul>
              <li>Y-axis: Shows the average duration of the FSOD on a specific day in blue.</li>

              <li>Y-axis: Shows the average number of records downloaded on a specified day during the
                FSOD sync in pink.</li>

              <li>X-axis: Shows the app start time.</li>

            </ul>
            <p>The average duration of the FSOD on a specific day helps you to monitor and analyze
              whether the duration of the FSOD has increased over time. The average number of records
              downloaded helps you to understand the reason for the increase in runtime, such as a huge
              number of records.</p>
            <p>You can use the component to:</p>
            <ul>
              <li>View Start Time, Average Duration, Average Downloaded Records, percentage of mobile
                devices that have the Average Duration of the FSOD, and average number of records
                downloaded by hovering the mouse over the graph.</li>

              <li>View the FSOD Average Duration for records created on a specific date by clicking the
                date on the graph. The FSOD Average Duration shows details for Average Duration and Average
                Downloaded Records. For more information, see the FSOD Average Duration Report
                section.</li>

              <li>Navigate to FSOD Average Duration Report by clicking View Report (FSOD Average
                Duration).</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e74 ">API Calls per Day (Last Week)</td>

          <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e77 ">API Calls per Day</td>

          <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e80 ">
            <ul>
              <li>Y-axis: Shows the total number of API calls made from the mobile devices in the previous
                week.</li>

              <li>X-axis: Shows the app start time (date)</li>

            </ul>
            <p>You can use the component to:</p>
            <ul>
              <li>View Start Time, Sum of Total API Calls, and the percentage of Total API Calls by
                hovering over the bar chart.</li>

              <li>View the API Calls per day report for records created on a specific date by clicking the
                date on the graph. The API Calls per day report shows details for Start Time, Sync History
                Log, Sync Type, Installation Id, Total API Calls, Sync Run Completed, Sync State, and
                Created By. For more information, see the API Calls per Day Report section.</li>

              <li>Navigate to the API Calls per Day Report by clicking View Report (API Calls per
                day).</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e74 ">Deployment Package Installation Overview</td>

          <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e77 ">Deployment Package Installation Overview</td>

          <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e80 ">
            <ul>
              <li>Y-axis: Shows the deployment mobility package name.</li>

              <li>X-axis: Shows the number of times a Deployment Mobility package was successfully
                installed on the mobile devices.</li>

            </ul>
            <p>You can use the component to:</p>
            <ul>
              <li>View the Deployment Mobility package name and the number of times the Deployment
                Mobility Package was successfully installed on the mobile devices by hovering over the bar
                chart.</li>

              <li>View the Installation Overview component by clicking the Deployment Mobility Package
                name or Record Count on the graph.</li>

              <li>View the Deployment Package Installation Overview report that shows the details of the
                Deployment Mobility Package name and the number of times the Deployment Mobility Package
                was installed on the mobile devices.</li>

              <li>Navigate to the Deployment Package Installation Overview Report section by clicking View
                Report Deployment Package Installation Overview.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e74 ">Device Tracemode Overview</td>

          <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e77 ">Device Tracemode Overview Report</td>

          <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e80 ">
            <p>A table provides an overview of the devices that are in Tracemode, user details, device
              details, and Tracemode Duration. You can use the component to:</p>
            <ul>
              <li>View user details by clicking the name of the user in the User column.</li>
              <li>View device details by clicking Device Details in the Device Details column.</li>
              <li>View the Device Tracemode Overview report by clicking View Report (Device Tracemode
                Overview). The Device Tracemode Overview provides a detailed report on the user details,
                device details, and Tracemode Duration.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e74 ">Current Deployment Package Utilization Overview</td>

          <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e77 ">Current Deployment Package Utilization Overview</td>

          <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d6845e80 ">
            <ul>
              <li>Y-axis: Shows the Deployment Mobility Package name.</li>

              <li>X-axis: Shows the number of devices that are using a Deployment Mobility Package. </li>

            </ul>
            <p>You can use the component to:</p>
            <ul>
              <li>View the Deployment Mobility Package name and the number of mobile devices that are
                using the Deployment Mobility Package by hovering over the bar chart.</li>

              <li>View the Current Deployment Package Utilization Overview report that shows the details
                of the Deployment Mobility Package and the number of mobile devices that are using the
                Deployment Mobility Package by clicking the package name.</li>

              <li>Navigate to the Current Deployment Package Utilization Overview Component Report section
                by clicking View Report Current Deployment Package Utilization.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>