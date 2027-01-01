---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a257f820eb853566671724b289c7ebbb7b6326e8656b911ebe67e540588d9d6
title: Add Donor Briefs in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_donor_briefs_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_donor_briefs_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dae670ca3a8932e519a54fc284bdfd30884d3737f17b8a06024dcbc8dae4f1aa
description: To generate your donor brief, upload customized donor brief templates and add them to your template library. Select a library template to generate a brief formatted to its specifications.
products:
  - Nonprofit
release: "264"
---
# Add Donor Briefs in Nonprofit

To generate your donor brief, upload customized donor brief templates and add them to your template library. Select a library template to generate a brief formatted to its specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37835e37">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e37 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e37 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37835e82">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37835e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e82 ">To add donor brief templates to a template library:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e85 ">
              <p dir="ltr">Fundraising_Admin permission set group</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Docgen Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Create Template**.
3. Enter these details in the Template Details section.
    1. Enter a name for your template without any spaces between the words. For example, DonorBrief2024.
    2. For Template Type, select the type of template you’re creating.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
        
        Note The template type is usually Microsoft Word, which is the default value.
    3. In Token Mapping, retain the default entry of JSON.
    4. In Token Mapping Methods, select **Omni Data Transformation**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
        
        Note Context Service is also available but requires you to turn on context definitions.
4. In the Document Preview section, click **Upload Files** and select a customized template file for your org.
5. Click **Done** after the file upload is complete.
6. Save your changes.
7. To make this template available for use, click **Activate**.
8. From the App Launcher, find and select **Files**.
9. Open Libraries and select **Docgen Document Template Library**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note If you don't see the Docgen Document Template Library on the Libraries tab, add the Salesforce CRM Content User to your user profile and save.
10. Click **Manage Members**.
11. Under Add Members, select **Public Groups** and give them Viewer access. You can also add yourself as a single person (as opposed to only being part of a public group) with Library Administrator access.