---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 294d0270c704408e9834b2564d5429b8995a9e7eb5ed85aa947b1794c9c29109
title: Set Up Article Summary in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enable_summaries_in_experience_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enable_summaries_in_experience_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eeb565fca2008cf7480624e951c631dada7ecebd1c0b27e0b1dfecf85ea573d
description: Add the Knowledge Article Summary Lightning web component to the Knowledge or Article Detail page in Experience Builder and publish the site to display the AI-generated summaries on your public-facing site. This component is compatible with both Aura and LWR sites.
products:
  - Service Cloud
release: "264"
---
# Set Up Article Summary in Experience Builder

Add the Knowledge Article Summary Lightning web component to the Knowledge or Article Detail page in Experience Builder and publish the site to display the AI-generated summaries on your public-facing site. This component is compatible with both Aura and LWR sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR </a>Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94451e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">To create and manage Agentforce Service agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">Manage Agentforce Service Agents permission set AND Manage AI Agents To let the agent
              user securely access data and perform actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&amp;language=en_US&amp;type=5" target="_blank">Best Practices for Agent User Permissions</a>.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">
              <p>Prompt Template Manager permission set </p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
              site OR View Setup and Configuration AND be a member of the site AND have appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">To enable digital experiences</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94451e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure you've completed these steps:

- Your org has assigned CustomerCommunity or CustomerCommunityPlus licenses.
- An Experience Cloud site is active with at least one published knowledge article.
- Service AI Grounding is enabled for Knowledge data in Setup.
- An Agentforce Service Agent is configured for your site.
- The Improve Performance of Connect APIs in your LWR Sites setting is disabled in your site's Administration workspace.

Use these steps to add the Summary Component to Your Site

1. From Setup, in the Quick Find box, enter Service Cloud Einstein, and then select **Service AI Grounding**.
2. On the Service AI Grounding page, turn on **Service AI Grounding**.
3. Under Knowledge, select only public fields that are accessible to portal and guest users for use in summary generation, and then click **Activate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note To prevent exposure of sensitive data, make sure that only public Knowledge fields are selected. If a private field was previously selected, data from those fields may still appear in Q&A and summary content for guest users, while authenticated users are not affected.
    
    ![Tun on Service AI grounding](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/turn_on_ai_service_grounding.png)
4. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
5. Next to your experience site, click **Workspaces**.
6. Select the **Builder** tile to open Experience Builder.
7. Navigate to the Knowledge Detail page template for LWR sites or the Article Detail page for Aura sites.
8. From the Components palette, drag the **Knowledge Article Summary** component onto the page.
9. In the component properties panel, configure the settings as needed, such as style properties.
10. Click **Publish** to deploy the site changes.