---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9756e3a66c5da830d718dbb2fb4f0f2aa62c92d13457f7b6611be02909ad978c
title: Setup Information and Navigation in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_help_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_help_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7653309e8693a4f5761b502b7b468a77070251739ee3223d4b12b296a16f2dd1
description: Use Agentforce to get information sourced from Salesforce documentation directly in the flow of work, with links to relevant Setup pages or Salesforce Go features. You can also get information about setup changes tracked in the Setup Audit Trail. Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Setup Information and Navigation in Setup with Agentforce

Use Agentforce to get information sourced from Salesforce documentation directly in the flow of work, with links to relevant Setup pages or Salesforce Go features. You can also get information about setup changes tracked in the Setup Audit Trail. Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150852e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to Setup information and navigation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150852e125">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150852e128">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150852e131">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e125 ">Get information on what the Setup agent can help you with.</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e128 ">
              <ul>
                <li>“What can you do?”</li>

                <li>“What can you do related to user management?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e125 ">Get information about a Salesforce task or feature and get links to relevant setup
              pages</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e128 ">
              <ul>
                <li>“How do I enable knowledge search answers in experience sites?”</li>

                <li>“How to do pre-filtering with search manager?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e125 ">Navigate directly to the relevant Setup or Salesforce Go page to complete a
              task</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e128 ">
              <ul>
                <li>“Where can I create my own Agentforce agent?”</li>

                <li>“Where can I configure org-wide email addresses for sending emails?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e125 ">Get Setup Audit Trail entries filtered by a specific criteria</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e128 ">
              <ul>
                <li>“Show changes made by Connor Tan during the last 100 days.”</li>

                <li>“Filter audit trail data by changes related to permission sets.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d150852e131 ">None</td>

          </tr>
        </tbody>
      </table>

## Setup Information and Navigation Considerations

- When Setup with Agentforce is initially enabled in your org, navigation links may take up to 20 minutes to become available.
- Optionally, you can enable Data 360 when enabling Setup with Agentforce. Data 360 standard permission sets are associated with the default data space when Data 360 is enabled. For more information, see [Associate a Permission Set with a Data Space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&type=5&language=en_US).
- If Data 360 was enabled when you turned on Setup with Agentforce, leftover Setup Page Search Metadata artifacts can remain in Data 360. Salesforce now provides Setup page metadata through a Salesforce-managed service, so these artifacts aren’t used for Setup information and navigation. To reclaim storage, [delete them](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_delete_dc_artifacts.htm&release=264.0.0&type=5 "Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent."). Leaving them in place doesn’t affect the Setup agent.