---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa34d84bc2b143ff7138269c5601432685f78565eabaceac88fd201adbae6195
title: Create a Custom Object in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dev_objectcreate_task_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9591c2d4e768ce5a71e8dc93fde9eb0e938218381bab9f620c6f0c13abd0a553
description: Track and store data that’s unique to your organization.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Custom Object in Lightning Experience

Track and store data that’s unique to your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151785e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151785e82 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151785e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, ask the Setup agent, “Can you help me create a custom object?” For more information, see [Data Model Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_data_model.htm&language=en_US).

1. From the Object Manager tab in Setup, click **Create** | **Custom Object**.
2. Complete the fields for your custom object and configure its features.
3. If you want to create a custom tab for the object immediately after you save it, select **Launch New Custom Tab Wizard after saving this custom object**.
    
    To create the custom object tab later, from Setup in the Quick Find box, enter Tabs, and then click **Tabs**.
4. Save the new object.
5. In the Object Manager, click **Fields & Relationships**, and create the custom fields that your object needs.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip If you don’t want your users to see the new custom object while you design and test it, to hide it, set the deployment status to In Development.

#### See Also

- [Create a Custom Object from a Spreadsheet in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex_from_spreadsheet.htm&release=264.0.0&type=5 "Use custom objects to track and store data that’s unique to your organization. If you prefer not to create a custom object and its fields manually, you can use a spreadsheet to add the object and its fields and populate all its record data.")
- [Fields Required for Creating Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate.htm&release=264.0.0&type=5 "When you create a custom object, several fields are required to define how you can access the object.")
- [Considerations for Creating Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_notes.htm&release=264.0.0&type=5 "Before you create a custom object, make sure that you review these considerations.")
- [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&release=264.0.0&type=5 "Track and store data that’s unique to your organization. Follow different steps, depending on which Salesforce experience you’re using.")