---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d20fe423ae8a8c0a3ea3d9219b036817fc3fb865723d696a1f61120b97c2c5a
title: Triggered Sends Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_triggered_sends_tracking_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_triggered_sends_tracking_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b1ab8b4098eec3ee82cc01e77e94403bdda16d6896fdf2e45f1da57c2e02287
description: The Triggered Sends Tracking report contains standard tracking information for a triggered send over a time period. You can use this report to determine the effectiveness of a triggered send in producing opens and clicks and not causing unsubscribes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Triggered Sends Tracking

The Triggered Sends Tracking report contains standard tracking information for a triggered send over a time period. You can use this report to determine the effectiveness of a triggered send in producing opens and clicks and not causing unsubscribes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49562e36">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49562e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Period</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Window of time in which a send was triggered</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Sends</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the period</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Deliveries</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the Period that did not
            bounce</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Delivery Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Percentage of sends triggered during the Period that did not
            bounce</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Total Bounces</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the Period that bounced</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Bounce Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Percentage of sends triggered during the Period that bounced</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Unique Opens</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the Period that were opened;
            includes only the first time the email was opened</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Open Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Percentage of sends triggered during the Period that were
            opened</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Cumulative Opens</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Total number of opens for sends triggered during the period; includes
            multiple opens from the same subscriber</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Unique Clicks</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the Period that were clicked;
            includes only the first time the email was clicked</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Click Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Percentage of the sends triggered during the Period that were
            clicked</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Cumulative Click</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Total number of clicks for sends triggered during the period;
            includes multiple clicks from the same subscriber</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Unique Unsubscribes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Number of sends triggered during the Period that resulted in an
            unsubscribe; includes only the first instance of unsubscribe</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Unsubscribe Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">Percentage of the sends triggered during the Period resulting in an
            unsubscribe</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e36 ">Cumulative Unsubscribe</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49562e39 ">
            <p>Total number of unsubscribes from sends triggered during the period;
              includes unsubscribes through multiple channels for the same
              subscriber.</p>
            <p style="margin-bottom:0;">For example, if a subscriber both clicks the one-click unsubscribe
              link and sends a spam complaint, this value counts two unsubscribes
              for the triggered send.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")