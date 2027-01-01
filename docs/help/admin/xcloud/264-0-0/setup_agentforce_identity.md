---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c66b6a710643ed15bb8dfdeec54a9717ac13dfc2cfc775c4cb29e25b43b1902a
title: Identity Management in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed37d46fdb3ad2517187de99f927174a45d8393b8efee2df2d0a99345d07b110
description: Use Agentforce to configure Salesforce identity services like creating an external client app or migrating a connected app.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Identity Management in Setup with Agentforce

Use Agentforce to configure Salesforce identity services like creating an external client app or migrating a connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112730e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to user identity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:50%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112730e126">Supported Task</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112730e129">Example Requests</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112730e132">Additional Required User Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Get information on supported tasks for identity management</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“What can you do related to identity management?”</li>

              <li>“How can you help me manage identity services?”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Summarize a connected app</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Summarize the Acme connected app.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Manage Connected Apps</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Migrate a connected app to an external client app</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Migrate the Acme connected app to an external client app.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Manage Connected Apps</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Create an external client app</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Create a new external client app.”</li>

              <li>“Make an external client app.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Create, edit, and delete External Client Apps</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Summarize an external client app</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Summarize the Acme external client app.”</li>

              <li>“I want to summarize an external client app.”</li>

              <li>“Summarize an external client app.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">View all External Client Apps</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Initiate an Auth Provider</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“I want to integrate an Auth Provider.”</li>

              <li>“I want to initiate an auth provider with Salesforce.”</li>

              <li>“I want to initiate an auth provider with Google.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Get a list of external client apps or connected apps</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“List all the external client apps.”</li>

              <li>“List all the external client apps named Acme App.”</li>

              <li>“List external client apps with contact email acme@example.org.”</li>

              <li>“List all the connected apps.”</li>

              <li>“List all the connected apps with name containing Acme.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Manage Connected Apps</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Disconnect Salesforce Authenticator from a User</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“I want to disconnect Salesforce Authenticator from Jason Beck.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Manage Multi-Factor Authentication in User Interface</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Summarize security compliance</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>"Summarize MFA adoption."</li>

              <li>"Show me admin users without phishing-resistant MFA."</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Get a list of login failures</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Show me login history with failed password attempts.”</li>

              <li>"Can you show me login errors for mobile users?"</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">
            <p>Execute Prompt Template</p>
            <p> AND</p>
            <p style="margin-bottom:0;">Monitor Login History</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Summarize login failures</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Summarize login history for Mary Evans.”</li>

              <li>“Summarize login failures by platform.”</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Monitor Login History </td>

        </tr>
        <tr class="">
          <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e126 ">Set up an Auth. Provider</td>

          <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e129 ">
            <ul>
              <li>“Create an OpenID Connect authentication provider."</li>

              <li>"How do I create an authentication provider?"</li>

            </ul>
          </td>

          <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d112730e132 ">Manage Auth Providers</td>

        </tr>
      </tbody>
    </table>