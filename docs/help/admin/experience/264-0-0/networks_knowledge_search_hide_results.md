---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b25fad5cdbf3a870462e4e34a8860cc89571bb28f84bf5e2b93b4ac0a18418c
title: Hide Fields in Lightning Knowledge Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_knowledge_search_hide_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_knowledge_search_hide_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040a21d881eef168d5372ecd79c4b5352b373b9cf8bf1129f76c60e3823eca07
description: When you display Knowledge search results in a grid layout, you can adjust the Knowledge search layout for different user profiles. Use this capability to hide some of the information that’s returned in results from different user profiles.
products:
  - Experiences
release: "264"
---
# Hide Fields in Lightning Knowledge Search Results

When you display Knowledge search results in a grid layout, you can adjust the Knowledge search layout for different user profiles. Use this capability to hide some of the information that’s returned in results from different user profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Salesforce Knowledge is available in <strong>Essentials</strong> and <strong>Unlimited</strong>
                Editions with Service Cloud.</p>
              <p style="margin-bottom:0;">
                <span>Salesforce Knowledge is available for an additional cost in:
                  <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
                  Editions. For more information, contact your Salesforce
                  representative.</span>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td>

          </tr>
        </tbody>
      </table>

To use this feature, Salesforce Knowledge must be enabled in your org.

1. Open your site’s Administration Workspace.
2. Go to **Preferences** | **General**, and select the **Use a profile-based layout for Lightning Knowledge search results** checkbox.
3. Click **Save**.
4. In Salesforce Setup, go to Object Manager, and click **Knowledge**.
5. Click **Search Layouts**.
6. Click a user profile, and remove the information that you want to hide.
    
    Repeat step 6 for each user profile that you want to change.