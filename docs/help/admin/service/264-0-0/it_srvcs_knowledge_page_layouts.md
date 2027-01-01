---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ddfbaabe009f35090304b96cf4bf25a6f3deb471ecd3c3ab90649bbdc088e10
title: Create Page Layouts for Different IT Service Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_knowledge_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_knowledge_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfbac32d15b90f94e8c65b58fc876944a7cef9f9f1d92a119dbb3186cac7d1aa
description: Create and customize page layouts for each knowledge article record type so IT fulfillers see the most relevant information. Page layouts define the fields, sections, and actions that appear when a user creates or views a knowledge article.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create Page Layouts for Different IT Service Knowledge Articles

Create and customize page layouts for each knowledge article record type so IT fulfillers see the most relevant information. Page layouts define the fields, sections, and actions that appear when a user creates or views a knowledge article.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128990e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128990e72 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128990e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128990e72 ">To assign page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128990e72 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

Before you create page layouts, create [custom fields](https://help.salesforce.com/s/articleView?id=service.it_srvcs_knowledge_article_fields.htm&release=264.0.0&type=5 "Customize your IT Service org by creating specialized custom fields on knowledge objects to capture critical information such as root cause, workarounds, issues, and resolutions.") and [record types](https://help.salesforce.com/s/articleView?id=service.it_srvcs_knowledge_record_types.htm&release=264.0.0&type=5 "Use record types to organize different types of knowledge articles for IT Service. Tailor each article type with a unique layout and designated fields. This optimizes content structure for various support scenarios, such as known errors, troubleshooting guides, or how-to instructions.") for IT service knowledge articles.

1. Create a page layout.
    1. In Setup, find and select **Object Manager**.
    2. Find and select the **Knowledge** object.
    3. Select **Page Layouts**.
    4. Click **New**.
    5. From the dropdown menu for Existing Page Layout, select **Knowledge Layout**.
    6. Enter the **Page Layout Name**, such as Troubleshooting Guide.
    7. Save your changes.
2. Customize the page layout by dragging and dropping the fields that are relevant to that knowledge article type.
    1. In the Page Layout Editor, drag fields from the palette onto the Information section of the layout.
        
        For example, include fields such as Summary, Publication Status, and Owner
    2. To add custom fields, create a section, such as Details and drag your custom fields from the palette.
        
        For example, add fields such as Issue, Root Cause, and Resolution.
    3. Add related lists to the page layout by dragging them from the palette to the Related Lists section.
        
        Examples include Cases, Incidents, Problems, and Change Requests.
    4. To add authoring actions, drag actions from the Mobile & Lightning Actions section in the palette to the Salesforce Mobile and Lightning Experience Actions section.
        
        For example, add actions such as Edit as Draft, Publish, and Delete Article.
    5. Save your changes.
        
        When prompted, click **Yes** to override the user’s layout preferences.
3. Assign the page layout to the relevant record type.
    1. From the Knowledge page, select **Page Layout Assignment**.
    2. Click **Edit Assignment**.
    3. Select the cells that you want assign a particular page layout to.
        
        For example, to assign the custom page layout you created for Troubleshooting Guides, select the entire column.
    4. From the **Page Layout To Use** dropdown, select the page layout you created.
    5. Save your changes.

Similarly, create custom page layouts for other knowledge article record types you created previously.