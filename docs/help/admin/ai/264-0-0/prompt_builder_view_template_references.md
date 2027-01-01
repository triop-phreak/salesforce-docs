---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f564a65ebe9730248b2d73875c18cb9a120b13823f73a1ad1e89f97c8aa077
title: View Template References
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_view_template_references.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_view_template_references.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b721f910c93aade8bcafb9f032b2d75035a85693b3453acf78efef583e44ec3b
description: Use Template References to identify where a prompt template is used and safely remove those dependencies before making changes.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# View Template References

Use Template References to identify where a prompt template is used and safely remove those dependencies before making changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173093e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173093e69 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173093e69 ">
              <p>Prompt Template Manager permission set
              </p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
              <p>
                OR
              </p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. In the Prompt Templates list view, locate the template that you want to review.
3. Click the actions menu, and then select **Delete Template**.
4. Review the references modal to see all the components that use the template.
5. Return to Prompt Builder, and then repeat the steps to open the Delete Template modal.
6. Verify that no references appear.
7. Delete the template version, or update the template as needed.