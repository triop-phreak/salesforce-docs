---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38925429b6b46374a69af63f8dffcebe50e65799139b316db1ac21c40a913c6f
title: Enable Builder Central from Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/enable_builder_central_from_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.enable_builder_central_from_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b187fd4926e9f4c1a2a53fa27e5eacbdfb150295267050d1ebfe258d9b9362a
description: Turn on Builder Central from Setup. If you used the Beta version of Builder Central, turn it on again for the General Availability release.
products:
  - Platform
release: "264"
---
# Enable Builder Central from Setup

Turn on Builder Central from Setup. If you used the Beta version of Builder Central, turn it on again for the General Availability release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d940e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">To access Flex Credits paid option in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">
              <p>Access Builder Central, Agentforce Platform Developer and Admin license, and Agentforce
                Developer and Admin Tools permission set.</p>
              <p style="margin-bottom:0;">Builder Central Foundation user permission is included in the Agentforce Developer and
                Admin Tools permission set.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">To access Unmetered License paid option in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d940e76 ">
              <p>Everything for Flex Credits</p>
              <p>AND</p>
              <p>Agentforce 360 Platform—Developer and Admin Tools SKU</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set that includes Unmetered Platform Developer and AI User license,
                Provide access to unmetered Agentforce Vibes and AI-powered developer and admin tools user
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Builder Central, and then select **Builder Central**.
2. In the Builder Central Availability section, turn on the toggle.
3. Assign the Access Builder Central permission set to yourself to get access to Builder Central.
4. Use the link provided to manage permission sets for team members who also need to access Builder Central. You can start building with your org’s free daily allocation.
5. Optionally, to set up a paid plan, go to the Access Plan section and select your paid plan from the two options.
    
    You can select **Flex Credits** where you pay based on token usage, or an **Unmetered License** to access monthly token allocation.
    
    Follow the steps for your plan.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d940e204-option">Plan</th>

            <th style="vertical-align:bottom;text-align:left;" id="d940e204-desc">Steps</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d940e204-option" id="d940e217">Flex Credits</th>

            <td style="vertical-align:top;" headers="d940e204-desc d940e217">
              <p>1. Select <strong class="uicontrol">Enable Einstein</strong>.</p>
              <p>2. Assign users to the Enable Agentforce Developer and Admin Tools permission Set &amp;
                licenses.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d940e204-option" id="d940e235">Unmetered License</th>

            <td style="vertical-align:top;" headers="d940e204-desc d940e235">
              <p>1. Select <strong class="uicontrol">Enable Einstein</strong>.</p>
              <p>2. Assign users to the Enable Agentforce Developer and Admin Tools permission Set &amp;
                licenses.</p>
              <p>3. The Unmetered License also requires the Agentforce 360 Platform—Developer and Admin
                Tools SKU. After your org has this SKU, create a custom permission set that includes the
                Unmetered Platform Developer and Admin AI User license and the Provides access to unmetered
                Agentforce Vibes and AI-powered developer and admin tools user permission. Assign this
                permission set to users who need unmetered access.</p>
            </td>

          </tr>
        </tbody></table>
6. Optionally, in the Metadata Experts MCP Server section, select **Set Up Metadata Experts**. Activate the Metadata Experts MCP server.
    
    This feature is recommended as it helps the agent generate higher-quality metadata for complex builds, such as data models, flows, and permission sets.

#### See Also

- [Builder Central Usage, Billing, and Licenses](https://help.salesforce.com/s/articleView?id=platform.usage_billing.htm&release=264.0.0&type=5 "Builder Central uses three tiers to support your org's usage needs. Every org gets a free daily allocation, so you can start building right away without Einstein, Flex Credits, or a paid license.")