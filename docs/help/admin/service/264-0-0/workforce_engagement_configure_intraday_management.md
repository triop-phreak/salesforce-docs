---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6111654534d5377b8d8d127a15ee74822ab82d1bd0d036c21c013d35e95112c6
title: Admin Checklist for Intraday Management Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_intraday_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intraday_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0305b0207c8247e1fcf1432d96f28689baff7b181157a1b2913b787dbe516c70
description: Before your planners can launch and use the Intraday Management dashboard, configure Workforce Engagement for Intraday Management. The steps differ depending on whether you’re using an Omni-Channel queue-based routing workflow.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Admin Checklist for Intraday Management Setup

Before your planners can launch and use the Intraday Management dashboard, configure Workforce Engagement for Intraday Management. The steps differ depending on whether you’re using an Omni-Channel queue-based routing workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">Supported Editions for Workforce Engagement Management</a></td></tr></tbody></table>

## For Customers Using an Omni-Channel Queue-Based Routing Workflow

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120881e68">Configuration Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120881e71">Documentation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 1: Turn on Workforce Engagement.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_workforce_engagement2.htm&amp;release=264.0.0&amp;type=5" title="Provide supervisors with direct access to real-time intraday monitoring and schedule visibility.">Enable Workforce Engagement in Setup</a>
              </td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 2: Set up the history and forecast features.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intelligent_forecasts_1.htm&amp;language=en_US&amp;type=5" target="_blank">Admin Checklist for Workload History and Forecast
                  Setup</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 3: Create a Workload.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_workload_history_1.htm&amp;language=en_US&amp;type=5" target="_blank">Create a Workload</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 4: Create an Intelligent Forecast.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_intelligent_forecast.htm&amp;language=en_US&amp;type=5" target="_blank">Create an Intelligent Forecast</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 5: Set up the capacity plan feature.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_capacity_planning_1.htm&amp;language=en_US&amp;type=5" target="_blank">Admin Checklist for Capacity Plan
                  Setup</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">
                <div>
                  <p>Step 6: Create a capacity plan to meet this criteria:</p>
                  <ul>
                    <li>
                      <p>Is in an Omni-Channel queue-based workflow</p>
                    </li>

                    <li>Short-term</li>

                    <li>End time is at least 24 hours in future</li>

                  </ul>
                </div>
              </td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_capacity_plan.htm&amp;language=en_US&amp;type=5" target="_blank">Create a Capacity Plan</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 7: Add Intraday component to Service Cloud Command Center.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 ">Create the Intraday Omni Supervisor Page and Add Intraday Tab to Supervisor
                Configurations</td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 8: Take the steps in the Admin Checklist for Shift Scheduling
                Tools.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_scheduling_1.htm&amp;language=en_US&amp;type=5" target="_blank">Preparing for Shift Scheduling</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 9: Create shifts. Ensure that your shifts and your Intraday Management
                Dashboard are associated with the same service territory.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_shifts.htm&amp;language=en_US&amp;type=5" target="_blank">Create Shifts</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 10: Set up the shift segments feature.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_shift_segments.htm&amp;language=en_US&amp;type=5" target="_blank">Preparing to Use Shift Segments</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 11: Create shift segments.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_segment.htm&amp;language=en_US&amp;type=5" target="_blank">Create Shift Segments</a></td>

            </tr>
            <tr class="">
              <td data-label="Configuration Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e68 ">Step 12: Create Fatigue Scheduling Objectives.</td>

              <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120881e71 "><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_scheduling_objectives.htm&amp;release=264.0.0&amp;type=5" title="Establish maximum thresholds for continuous high-effort tasks and enforce required rest intervals during agent shifts.">Configure Fatigue Scheduling Objectives in Setup</a>.</td>

            </tr>
          </tbody>
        </table>