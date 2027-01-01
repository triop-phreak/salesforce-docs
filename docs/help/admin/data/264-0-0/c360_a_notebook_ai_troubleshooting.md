---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b682e2f2356daf711b1d6908de4d00c6d7bbf898d2f93279d38cbf5c4f131166
title: Troubleshoot Notebook AI Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_notebook_ai_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_notebook_ai_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e990e489e461c55f94676aae9423e1497f91501b7734e5f0a363bda8a6cc26f
description: Diagnose and fix the most common issues when setting up Notebook AI.
products:
  - Data 360
release: "264"
---
# Troubleshoot Notebook AI Errors

Diagnose and fix the most common issues when setting up Notebook AI.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101594e36">Error</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101594e39">Troubleshooting Suggestions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e36 ">Notebook AI enablement fails with the log error "<em>Unable to create a
              data-stream. Insufficient Permissions</em>"</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e39 ">
            <ul>
              <li>Ensure that the <strong>Data Cloud Salesforce Connector</strong> permission set includes
                these permissions.<ul>
                  <li>Customize Application</li>

                  <li>Manage Custom Permissions</li>

                  <li>Modify Metadata Through Metadata API Functions</li>

                  <li>View All Data</li>

                  <li>View All Fields (Global)</li>

                </ul>
              </li>

              <li>Ensure that the Platform Integration User is assigned the Data Cloud Salesforce
                Connector permission set.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e36 ">Notebook AI tab is not visible in the Salesforce org.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e39 ">
            <ul>
              <li>In <strong class="uicontrol">Setup</strong>, navigate to the user's profile and object
                settings, and enable Notebook AI.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e36 ">Custom data spaces don't show up in the Notebook AI admin screen</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e39 ">
            <ul>
              <li>In <strong class="uicontrol">Setup</strong>, go to <strong class="uicontrol">Permission Sets</strong>
                and select Data Cloud Architect permission set.</li>

              <li>Choose Data Cloud Data Space Management.</li>

              <li>Add the custom data space you where want to enable Notebook AI.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e36 ">Datakit deployment fails with SFDC_PERMISSION_ERROR</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d101594e39 ">
            <ul>
              <li>In <strong class="uicontrol">Setup</strong>, go to <strong class="uicontrol">Permission Sets</strong>
                and select Data Cloud Salesforce Connector permission set.</li>

              <li>Select Object Settings, and choose Data Knowledge Space Definitions.</li>

              <li>Edit Object Permissions and enable Read, Create, View All Records, View All
                Fields and save the updates.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>