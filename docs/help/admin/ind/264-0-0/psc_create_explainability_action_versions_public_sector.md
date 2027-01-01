---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7658546ac9110b74eea6eb171483fa2edcf423a4987788ec63ecdc294a00326
title: Create Explainability Action Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_explainability_action_versions_public_sector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_explainability_action_versions_public_sector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c61a64d80105242764305398a980ff392fd47edb5a88cee240d0f788b721da1
description: Define and store versions of the explainability actions used by your Decision Explainer business rules in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create Explainability Action Versions

Define and store versions of the explainability actions used by your Decision Explainer business rules in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48539e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48539e60 ">To set up Decision Explainer entities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48539e60 ">Decision Explainer Service Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Action Version**.
2. Click **New Explainability Action Version**.
3. For Label, enter a name. For example, enter License Fee Calculation v1.
4. Select **Active** to make this action version available for use.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note You can’t edit or delete active explainability action version records.
5. For Explainability Action Definition, click ![images/seach\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png) and select the explainability action definition for this explainability action version. One explainability action definition can have multiple explainability action versions.
6. Optionally, enter a Description.
7. Save your changes, or save them and create another explainability action version.