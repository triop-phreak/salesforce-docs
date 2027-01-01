---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13c57433417f215e65dfaf555347693ab43e3a92a1170080e1dfa5a7b24de5fb
title: Clone Stage Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_clone_stage_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_clone_stage_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c21d43fdccb29032fa9d1d578b021b18d500fb9571013ee8595bcf99ce924e
description: Create stage definitions for similar business processes applicable to different record types by cloning stage definitions. Clone a stage definition and map the stages from the existing definition to the new one.
products:
  - Manufacturing
release: "264"
---
# Clone Stage Definitions

Create stage definitions for similar business processes applicable to different record types by cloning stage definitions. Clone a stage definition and map the stages from the existing definition to the new one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3182e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3182e68 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3182e68 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Stage Management**.
2. Select the stage definition that you want to clone, and click **Clone**.
    
    You can also clone a stage definition in the Stage Management builder.
3. Enter the details such as name and developer name, and then select the record type.
    
    Reference Object and Reference Object Field can’t be modified and are prepopulated with the values from the existing stage definition.
4. Click **Next**.
5. In the **New Record Stage** column, select the stages that you want to map for the new definition.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_important.png)
    
    Important Deleting a stage mapping removes the stage from the cloned stage definition.
6. Save your changes.