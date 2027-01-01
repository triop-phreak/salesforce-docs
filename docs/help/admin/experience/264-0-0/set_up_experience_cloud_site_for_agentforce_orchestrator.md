---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a33cbc6ea7f7fe6dd99f0d53d5071bd2367a94e1b1967c906d84cd2b7ab106
title: Set Up Experience Cloud Site for Agentforce Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/set_up_experience_cloud_site_for_agentforce_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.set_up_experience_cloud_site_for_agentforce_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82984243faac2befc031f73b3546820c827d3701cab6de972fb44a4f9a5f4177
description: Link your Experience Cloud site to the Agentforce Orchestrator and configure the required page components for autonomous AI interactions. This setup makes it possible for your site to host the conversational and search features needed for a personalized user experience.
products:
  - Experiences
release: "264"
---
# Set Up Experience Cloud Site for Agentforce Orchestrator

Link your Experience Cloud site to the Agentforce Orchestrator and configure the required page components for autonomous AI interactions. This setup makes it possible for your site to host the conversational and search features needed for a personalized user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77090e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77090e66 ">To Configure Experience Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77090e66 ">
              <ul>
                <li>Create and Set Up Experiences</li>

              </ul>
              <ul>
                <li>Customize Application</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77090e66 ">To Publish Site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77090e66 ">
              <ul>
                <li>Create and Set Up Experiences</li>

              </ul>
              <ul>
                <li>View Setup and Configuration</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin make sure,

- You have a Search Config ID that contains Enterprise Knowledge Harmonized Data Model Objects.

- All Experience Cloud site users, including Customer Community Plus users, must have the API Enabled permission set. Without this, the search returns empty results.

1. From Setup, in the Quick Find box, enter Digital Experiences, then select **All Sites**.
2. Locate the site you want to configure and click **Workspaces**.
3. Click **AI Experiences**.
    
    The AI Experiences page opens, showing separate configuration sections.
4. In the Embedded Service Deployments (Guest Users) section, select the **embedded service deployment for unauthenticated (guest) users**.
5. In the Search Configurations section, select the search configuration for this site.
6. In the Agentforce Orchestrator section, select your **Agentforce Orchestrator configuration** from the dropdown.
7. Save your changes.