---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2305e7328dcedd40437232e8c9b7cf7e5aaf46a68077f06a08180d0657965637
title: Dashboard Data Visibility Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_view_as_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_view_as_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 250fcb8da725f41693d3ebc5535cf28b4049677c9580a82ac2153a9008c3499d
description: A dashboard viewer sees data based on the assigned privileges and access of the dashboard’s running user. A static dashboard displays data using the configured user’s privileges. A dynamic dashboard displays data based on the logged-in user.
products:
  - Cross Cloud
release: "264"
---
# Dashboard Data Visibility Considerations

A dashboard viewer sees data based on the assigned privileges and access of the dashboard’s running user. A static dashboard displays data using the configured user’s privileges. A dynamic dashboard displays data based on the logged-in user.

Because the privileges of the running user determine the data displayed in the dashboard, it’s possible to give dashboard viewers access to more data than they normally have. For example, if the running user is an admin or an internal user, viewers could see personally identifiable information (PII).

When setting the running user, users with View My Team’s Dashboards permission can view the dashboard as any user below them in the role hierarchy. Users with View All Data permission can edit the dashboard and view it as any user in the organization.

A user with one of these licenses can’t view a static dashboard if the running user has a different license type.

- Chatter
- Force.com Lightning Platform
- Customer Community
- Partner Community

A user can’t view a dynamic dashboard if the dashboard creator or initial running user has a different license type. To allow visibility, change the dashboard’s running user to a user with the same license type or grant the viewing user the Manage Dashboards in Public Folders permission.

If a dashboard widget uses Visualforce, the running user’s permissions aren’t considered. The content displays only if the viewing user has access to the Visualforce page.

## Locale Considerations

If the running user and the viewer are in different locales, report content is presented based on the viewer’s locale. However, for a static dashboard, the date/time fields use the running user’s locale. For a dynamic dashboard, date/time fields are localized depending on the dashboard’s configuration.

These examples show how the viewing perspective can vary for users in different locales.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d57366e85">Data Context</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d57366e88">Running User Toni (in California)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d57366e91">Viewing User Mia (in New York)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d57366e94">Viewing User Sri (in India)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Context" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e85 ">Report</td>

            <td data-label="Running User Toni (in California)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e88 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Mia (in New York)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e91 ">
              <p>2 PM (ET)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_2pm.png" alt="Clock image showing 2 pm"></span></p>
            </td>

            <td data-label="Viewing User Sri (in India)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e94 ">
              <p>11:30 PM (IT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11-30pm.png" alt="Clock image showing 11:30 pm"></span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Context" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e85 ">Static dashboard</td>

            <td data-label="Running User Toni (in California)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e88 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Mia (in New York)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e91 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Sri (in India)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e94 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Context" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e85 ">Dynamic dashboard (View dashboard as me, the running user)</td>

            <td data-label="Running User Toni (in California)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e88 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Mia (in New York)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e91 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Sri (in India)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e94 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Context" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e85 ">Dynamic dashboard (View dashboard as another person, Sri)</td>

            <td data-label="Running User Toni (in California)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e88 ">
              <p>11:30 PM (IT) when viewing the dashboard</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11-30pm.png" alt="Clock image showing 11:30 pm"></span></p>
            </td>

            <td data-label="Viewing User Mia (in New York)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e91 ">
              <p>11:30 PM (IT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11-30pm.png" alt="Clock image showing 11:30 pm"></span></p>
            </td>

            <td data-label="Viewing User Sri (in India)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e94 ">
              <p>11:30 PM (IT) </p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11-30pm.png" alt="Clock image showing 11:30 pm"></span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Context" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e85 ">Dynamic dashboard (View dashboard as the dashboard viewer)</td>

            <td data-label="Running User Toni (in California)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e88 ">
              <p>11 AM (PT)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11am.png" alt="Clock image showing 11 am"></span></p>
            </td>

            <td data-label="Viewing User Mia (in New York)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e91 ">
              <p>2 PM (ET)</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_2pm.png" alt="Clock image showing 2 pm"></span></p>
            </td>

            <td data-label="Viewing User Sri (in India)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d57366e94 ">
              <p>11:30 PM (IT) </p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/clock_11-30pm.png" alt="Clock image showing 11:30 pm"></span></p>
            </td>

          </tr>
        </tbody>
      </table>