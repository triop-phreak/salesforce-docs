---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 316fb1c58622010ff38c4559281842b45d1ad5bb49d673a869b3f1f36e88f320
title: Integrate Agentforce Vibes IDE with Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_integrate_agentforce_vibes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_integrate_agentforce_vibes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8875bf7a734dcb9a45126097cd4d2f0993b5f6b74fa820793f82788acec3673b
description: Agentforce Vibes IDE provides a modern developer experience and comes with everything you need to work with Salesforce DX MCP Server and Lifecycle Center tools (previously DevOps Center tools). We recommend setting up Agentforce Vibes IDE if you want to experience the capabilities of the MCP server.
products:
  - Salesforce Platform
release: "264"
---
# Integrate Agentforce Vibes IDE with Lifecycle Center

Agentforce Vibes IDE provides a modern developer experience and comes with everything you need to work with Salesforce DX MCP Server and Lifecycle Center tools (previously DevOps Center tools). We recommend setting up Agentforce Vibes IDE if you want to experience the capabilities of the MCP server. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27519e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27519e92 ">To use Agentforce Vibes IDE:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27519e92 ">View All Data</td>

          </tr>
        </tbody>
      </table>

To set up Agentforce Vibes IDE, see [Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Lifecycle Center MCP tools may be used by, or in connection with, tools, including Salesforce Services, that consume paid credits or entitlements.

## Clone the Repository and Authorize

Clone your Lifecycle Center project repository into Agentforce Vibes IDE and authorize the connection to your Salesforce org.

1. Go to Setup in your Salesforce sandbox org.
2. Find and click Agentforce Vibes in the menu.
3. In Agentforce Vibes IDE, click the hamburger icon in the Activity Bar, and then select **Terminal** | **New Terminal**.
4. Go to the /home.codebuilder/ directory.
5. Clone your Lifecycle Center Project source control repository into the Agentforce Vibes IDE environment.
    
    See [Create a Project from a Repository](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-create-project-from-repo.html).
    
    `git clone https://<source_control_provider>/<Lifecycle Center Project Path>.git`
6. Enter your source control credentials when prompted.
7. Depending on the type of your source control repository, authorize and authenticate.
    - Public repo: The folder is cloned automatically and appears in your Explorer panel.
    - Private repo with two-factor authentication (2FA) enabled: Authorize Agentforce Vibes IDE to access your source control repository. Then, log in to source control or enter the 6-digit token shown in Agentforce Vibes IDE.
8. To switch to the new repository, click the hamburger icon in the Activity Bar and then click **File** | **Open Folder**.
9. Connect and authorize to a Salesforce org. 
    
    `sf org login web --set-default-dev-hub --alias DevHub`
10. Enter your Salesforce org credentials in the browser that opens.
11. Open Agentforce Vibes Extension and accept the terms and conditions.

## Select a Development Environment to Open Agentforce Vibes IDE

Define which environment opens by default when you open the IDE. We recommend that you open Agentforce Vibes IDE from an environment that is not in production.

1. From the Pipelines tab, select your pipeline, then click **Set Up** Agentforce Vibes Org.
2. On the Select Environment window, select the target org.
3. (Optional) If your target org isn't listed, connect to a new org and authenticate.
4. Save the environment as default.

To start using the AI capabilities in Lifecycle Center, set up the Salesforce DX MCP Server. The MCP server is integrated with the Agentforce Vibes Extension, which serves as the MCP client. See [Set Up Salesforce DX MCP Server](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_access_tools.htm&release=264.0.0&type=5 "Set up Salesforce DX MCP Server for use with Agentforce Vibes IDE, integrated with Agentforce Vibes Extension as the MCP client. Use prompts in Agentforce, a part of Agentforce Vibes Extension, to do common DevOps tasks, like managing work items, and resolving merge conflicts.").