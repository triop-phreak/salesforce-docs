---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e094d7ce6c282451a7b9755054a9233a5e6546783fac1f767cfae3e9afdfbcc3
title: Set Up Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71ff081dfc1b0ea9d78cb7dd135e26573ffc0852f1b7af3854a6fc7c89ff5e45
description: Turn on Builder Central and give each admin and builder access, so your team can start building apps, agents, Lightning apps, Lightning web components, and flows by describing what they want. If you used the Beta version of Builder Central, turn it on again for the General Availability release.
products:
  - Platform
release: "264"
---
# Set Up Builder Central

Turn on Builder Central and give each admin and builder access, so your team can start building apps, agents, Lightning apps, Lightning web components, and flows by describing what they want. If you used the Beta version of Builder Central, turn it on again for the General Availability release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2520e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To access Flex Credits paid option in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">
              <p>Access Builder Central, Agentforce Platform Developer and Admin license, and
                Agentforce Developer and Admin Tools permission set.</p>
              <p style="margin-bottom:0;">Builder Central Foundation user permission is included in the Agentforce
                Developer and Admin Tools permission set.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To access Unmetered License paid option in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">
              <p>Everything for Flex Credits</p>
              <p>AND</p>
              <p>Agentforce 360 Platform—Developer and Admin Tools SKU</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set that includes Unmetered Platform Developer and AI User
                license, Provide access to unmetered Agentforce Vibes and AI-powered developer and
                admin tools user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Builder Central uses Anthropic models available through Amazon Bedrock. If your org doesn't allow Anthropic models, Builder Central falls back to OpenAI models. In Einstein Setup, make sure that Amazon Bedrock Models (Amazon and Anthropic), OpenAI models, or both are turned on.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_note.png)

Note You don't need to enable Einstein to use Builder Central with daily free access. If you use a paid plan, such as flex credits or monthly licenses, make sure that Einstein is enabled in your org. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**. For details, see [Set up Einstein AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US). Until Einstein is turned on, the Access Builder Central user permission doesn't appear, so you can't assign it to your builders.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_important.png)

Important When you clone a sandbox, not all org settings carry over, including the Einstein setting. If the Access Builder Central permission isn't listed in a cloned sandbox, turn on **Einstein Setup** again, and then assign the permission.

You can enable Builder Central from Setup, or with assigned permissions, enable it from the App Launcher.

- **[Enable Builder Central from Setup](https://help.salesforce.com/s/articleView?id=platform.enable_builder_central_from_setup.htm&release=264.0.0&type=5)**  
    Turn on Builder Central from Setup. If you used the Beta version of Builder Central, turn it on again for the General Availability release.
- **[Enable Builder Central from the App Launcher](https://help.salesforce.com/s/articleView?id=platform.enable_builder_central_from_app_launcher.htm&release=264.0.0&type=5)**  
    With assigned permissions, enable Builder Central from the App Launcher. If you used the beta version of Builder Central, turn it on again for the General Availability release.