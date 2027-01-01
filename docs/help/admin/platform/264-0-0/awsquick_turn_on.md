---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf6aabf287f469d1b05fb0d7bfa05706fd90b21ed547758524d9ecd2841bd7e0
title: Turn On Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082ecea36c325dc7d7646fa47d9b4a2ef36316af92242c07522d57416cee1797
description: Use Salesforce Go to turn on Salesforce in AWS Quick (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that AWS Quick uses. You'll need to assign the permission set to your users and finish setting up the external client app.
products:
  - Platform
release: "264"
---
# Turn On Salesforce in AWS Quick (Beta)

Use Salesforce Go to turn on Salesforce in AWS Quick (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that AWS Quick uses. You'll need to assign the permission set to your users and finish setting up the external client app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15889e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15889e79 ">To turn on Salesforce in AWS Quick (Beta):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15889e79 ">Customize Application AND View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15889e79 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15889e79 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce Go pages, including the Salesforce in AWS Quick (Beta) page, aren't available in sandboxes yet. To test Salesforce in AWS Quick in a sandbox, see [Test Salesforce in AWS Quick in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_sandbox.htm&release=264.0.0&type=5 "Try Salesforce in AWS Quick with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect AWS Quick to your sandbox yourself. Register AWS Quick as an agent in the Headless Toolkit App, and then connect AWS Quick to your sandbox's Salesforce MCP server.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note In some Developer Edition orgs, the Salesforce in AWS Quick (Beta) page doesn't appear in Salesforce Go. If you don't see it, contact your Salesforce account executive.

1. From the gear icon, select **Salesforce Go**, and then search for **Salesforce in AWS Quick (Beta)** on the Salesforce Go Home page.
2. Select **Set Up**, and then, on the setup page, select **Get Started**.
3. Turn on **Salesforce in AWS Quick (Beta)**, and accept the terms.
    
    Salesforce Go activates the Headless 360 MCP server, creates the Salesforce in AWS Quick User permission set, and creates the AWS Quick Integration external client app with a placeholder callback URL.
4. Assign the Salesforce in AWS Quick User permission set to the users who use AWS Quick.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

Next, [finish setting up the external client app](https://help.salesforce.com/s/articleView?id=platform.awsquick_finish_eca.htm&release=264.0.0&type=5 "Salesforce Go creates the AWS Quick Integration external client app, but you add your AWS Quick callback URL and turn on the client credentials flow. Then, give the consumer key and secret to the person who creates the connector in AWS Quick."). We can't add your AWS Quick callback URL for you, because the URL differs depending on the region where users use AWS Quick.

To learn about AWS Quick callback URLs, see [Integrate external tools with AWS Quick Agents using Model Context Protocol (MCP)](https://aws.amazon.com/blogs/machine-learning/integrate-external-tools-with-amazon-quick-agents-using-model-context-protocol-mcp/).