---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2214cf992cc0c325eabf3e8600d88565c5331e5c7cf956f8b8def8240cbc94cc
title: Set Tab Visibility and Assign Object Permissions for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_assign_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_assign_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed3d809a9e94813ba48ba26468f3d7a7c80a8f85741bba2dad34aefd1f672c62
description: To make sure that Flexible Hierarchies are available to your users in App Launcher, set the Tab visibility. To manage hierarchy types and hierarchies, assign object permissions for the Flexible Hierarchy, Flexible Hierarchy Node, and Flexible Hierarchy Node Relation objects.
products:
  - Financial Services
release: "264"
---
# Set Tab Visibility and Assign Object Permissions for Flexible Hierarchies

To make sure that Flexible Hierarchies are available to your users in App Launcher, set the Tab visibility. To manage hierarchy types and hierarchies, assign object permissions for the Flexible Hierarchy, Flexible Hierarchy Node, and Flexible Hierarchy Node Relation objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d314766e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e68 ">To assign object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e68 ">To set tab visibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e68 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find, and select **Profiles**.
2. Click the profile that you plan to edit.
3. Click **Edit**.
4. Go to Tab Settings, and select **Default On for Flexible Hierarchies**.
5. Go to Administrative Permissions, and select **View Setup and Configuration**.
6. Go to Standard Object Permissions, locate these objects, and assign permissions according to the profiles.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:19.801980198019802%">
              <col style="width:26.534653465346537%">
              <col style="width:28.71287128712871%">
              <col style="width:24.95049504950495%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314766e174">Profile</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314766e177">Task</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314766e180">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d314766e183">Permissions</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Profile" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d314766e174 ">Flexible Hierarchy Admin</td>

                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To create and update hierarchy types</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">
                  <ul>
                    <li>Flexible Hierarchy</li>

                    <li>Flexible Hierarchy Node</li>

                    <li>Flexible Hierarchy Node Relationship</li>

                  </ul>
                </td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read, Create, Edit, and Delete</td>

              </tr>
              <tr class="">
                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To configure metric types, and create summary records</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">Flexible Hierarchy Node Summary</td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read, Create, Edit, and Delete</td>

              </tr>
              <tr class="">
                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To run validation jobs</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">Flexible Hierarchy Validation Job Runs</td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read, Create, Edit, and Delete</td>

              </tr>
              <tr class="">
                <td data-label="Profile" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d314766e174 ">Flexible Hierarchy Manager</td>

                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To create and update hierarchies by using the hierarchy types</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">
                  <ul>
                    <li>Flexible Hierarchy</li>

                    <li>Flexible Hierarchy Node</li>

                    <li>Flexible Hierarchy Node Relationship</li>

                  </ul>
                </td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read, Create, and Edit</td>

              </tr>
              <tr class="">
                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To view summary rollup metrics</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">Flexible Hierarchy Node Summary</td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read</td>

              </tr>
              <tr class="">
                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To view hierarchy validation job errors</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">Flexible Hierarchy Validation Job Runs</td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read</td>

              </tr>
              <tr class="">
                <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e174 ">Flexible Hierarchy User</td>

                <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e177 ">To view flexible hierarchies, summary rollup metrics, and validation job
                  errors</td>

                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e180 ">
                  <ul>
                    <li>Flexible Hierarchy</li>

                    <li>Flexible Hierarchy Node Summary</li>

                  </ul>
                </td>

                <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d314766e183 ">Read</td>

              </tr>
            </tbody>
          </table>