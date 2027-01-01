---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85f8738b80349ec293853f4eda4f2e04b6c8e14793829bcc7f20feafd6a2c128
title: Distribute Presentations to Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_distribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_distribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af6da88364e92b284f625a19da1ceb2848f3977da6bd5ce25b4be844ff86f226
description: Assign relevant territories to presentations so that only the sales reps for those territories can access them in the content library.
products:
  - Life Sciences
release: "264"
---
# Distribute Presentations to Territories

Assign relevant territories to presentations so that only the sales reps for those territories can access them in the content library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155218e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155218e66 ">To distribute presentations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155218e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you distribute email templates to territories, configure account territories and the territory hierarchy.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Presentations**.
3. Open a presentation, and then click **Edit**.
4. Under Territory Distribution, search for the territory name, or expand the territory alignment tree to find the right territory.
5. To select territories that aren’t aligned with the products assigned to the presentation pages, turn on **Select unassigned territories**.
6. To select individual territories to distribute the presentation to, select the checkboxes.
7. To assign the presentation to a parent territory and all child territories, double-click the parent checkbox.
    
    If you assign a presentation to a parent territory, all existing and new child territories are also aligned to that presentation.
8. Save your changes.

#### See Also

- [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.")