---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e25d751b07b50660fb4616f7c02ec2524d52fce0dbf433c37fa8ffa68d3503
title: Use AI Tools for Fundraising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b59262bf06bb2f00e745ea9282c59e630474882877a2b0e4f4f0b914188c7a8c
description: Set up and configure Fundraising by using headless operations with an AI agent. Work from the command line or another agent channel to turn on Fundraising without navigating the Salesforce UI.
products:
  - Education Cloud
release: "264"
---
# Use AI Tools for Fundraising

Set up and configure Fundraising by using headless operations with an AI agent. Work from the command line or another agent channel to turn on Fundraising without navigating the Salesforce UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Nonprofit editions with a Fundraising license.</td></tr></tbody></table>

An AI agent can turn on Person Accounts, turn on Fundraising, assign permission sets, create a default gift designation, and turn on related features. The agent uses the nonprofit-fundraising-configure agent skill to complete the Fundraising setup sequence, so you don't manually complete each setup step. The agent asks for your confirmation before it makes changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:41.66666666666667%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172180e79">Business Goal</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172180e82">Workflow Summary</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172180e85">Capabilities</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Business Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d172180e79 ">Turn on and configure Fundraising without navigating the Salesforce UI.</td>

          <td data-label="Workflow Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d172180e82 ">An admin or SI partner asks the agent to set up Fundraising. The agent checks Person
            Accounts, turns on Fundraising, assigns permissions, creates a default gift designation,
            and turns on Fundraising features. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools_setup.htm&amp;release=264.0.0&amp;type=5" title="Admins and SI partners ask an agent to turn on Fundraising, assign permissions, create a default gift designation, and turn on related features. Work from the command line or another agent channel to go from a blank org to a Fundraising-ready org.">Fundraising AI Tools Considerations</a>.</td>

          <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d172180e85 ">
            <ul>
              <li>Claude Code with the Salesforce CLI</li>

              <li>Agentforce Vibes</li>

              <li><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP Server (Beta)</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Fundraising AI Tools Considerations](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools_setup.htm&release=264.0.0&type=5)**  
    Admins and SI partners ask an agent to turn on Fundraising, assign permissions, create a default gift designation, and turn on related features. Work from the command line or another agent channel to go from a blank org to a Fundraising-ready org.
- **[Set Up Fundraising with AI Tools](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools_setup_task.htm&release=264.0.0&type=5)**  
    Use these steps to set up Fundraising by using Claude Code or Agentforce Vibes.