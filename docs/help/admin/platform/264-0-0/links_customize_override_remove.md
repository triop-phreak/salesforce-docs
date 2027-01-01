---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 581c127be04b15483dd4097d500c0edf20a1cd74d348c746a385cb47bf7bd1ed
title: Remove Overrides for Standard Buttons and Tab Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_customize_override_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_customize_override_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e39905bf5261716aabdbc9ca94802d7b4a1af225ae6b11e9ea4a4aafb84a9ea1
description: Remove applied overrides for standard buttons and links in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Remove Overrides for Standard Buttons and Tab Home Pages

Remove applied overrides for standard buttons and links in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p>Visualforce
                overrides also available in: <strong>Contact Manager</strong>,
                <strong>Group</strong>, and <strong>Professional</strong> Editions
              </p>
              <p style="margin-bottom:0;">Record
                types available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182389e100">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182389e100 ">To override standard buttons and tab home pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182389e100 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182389e100 ">To reset button and tab home page overrides:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182389e100 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object whose button or link you want to edit, go to Buttons, Links, and Actions.
2. Next to the standard button or link that has overrides applied, click **Edit**.
3. For the Salesforce Classic override, select **No override (use default)**.
    
    For actions that are supported only in Salesforce Classic, you see these options.
    
    ![Override properties for delete action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/links_override_delete.png)
4. To also remove overrides for Lightning Experience or the Salesforce mobile app, select **Use the Salesforce Classic override**.
    
    For actions that are also supported in Lightning Experience and the Salesforce mobile app, you see these options.
    
    ![Override properties for new action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/links_override_new.png)
5. Save your changes.