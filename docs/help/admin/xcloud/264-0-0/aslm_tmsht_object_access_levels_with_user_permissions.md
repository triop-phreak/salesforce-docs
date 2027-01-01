---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ac3a6bbbf43eb329998e023c518d82b3c767f31ab66d23e5724273d89f5f150
title: Object Access Levels with User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_object_access_levels_with_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_object_access_levels_with_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cae22dbb33715115a4972f1b53efa7f4a597f71867b989b3519bd683c9a13c8
description: Set the access of objects based on the roles of technicians, supervisors, and admins with permission sets for Timesheets and Labor Cost Optimization.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Object Access Levels with User Permissions

Set the access of objects based on the roles of technicians, supervisors, and admins with permission sets for Timesheets and Labor Cost Optimization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Assign these permission sets to their respective roles in your org.

- Labor Cost Optimization Resource: Technicians
- Labor Cost Optimization Supervisor: Supervisors and Crew Leaders
- Labor Cost Optimiaztion Admin: Admins

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15161e79">Objects</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15161e82">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Technicians</code></pre>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15161e88">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Supervisors and Crew Leaders</code></pre>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15161e94">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Admins</code></pre>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Cost Center</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Job Expense Type</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Pay Type</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Supplemental Compensation</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Service Resource Cost Rule</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Time Sheet Entry Item</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Time Sheet Wage Type Summary</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Labor Union</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Overtime Approver</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Overtime Type</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Time Sheet Validation Error</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">PayGrade</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">PayGradeStep</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">PayGradeStepLocation</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">VehicleDefinition</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Vehicle</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">ServiceResource</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">RU</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Product2</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Location</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">ServiceAppointment</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">RU</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Asset</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Contact</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Account</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">R</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Time Sheet</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">CRUD</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">CRUD</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Time Sheet Entry</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">CRUD</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">CRUD</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e79 ">Geolocation Based Action</td>

            <td data-label="Technicians" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e82 ">RU</td>

            <td data-label="Supervisors and Crew Leaders" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e88 ">RU</td>

            <td data-label="Admins" class="slds-cell-wrap" style="vertical-align:top;" headers="d15161e94 ">CRUD</td>

          </tr>
        </tbody>
      </table>