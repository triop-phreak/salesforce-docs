---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c23d4560bb76887b671811f54728cbd4789886df296c007c4459a6448b6f520d
title: Copy Landing Pages from Your Account Engagement Business Unit to a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_copy_landing_pages_to_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_landing_pages_to_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9129b07fe8aa5cb7edd4deea21245a963c85011006749ff641732ba7265b99bf
description: To use landing pages in future marketing campaigns, copy them to a CMS Marketing workspace.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Copy Landing Pages from Your Account Engagement Business Unit to a CMS Workspace

To use landing pages in future marketing campaigns, copy them to a CMS Marketing workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40667e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40667e71 ">To copy landing pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40667e71 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Landing Pages page.
    - In Account Engagement, select **Marketing** | **Landing Pages** | **Landing Pages**.
    - In the Lightning app, select **Content** and then **Landing Pages**.
2. Select the landing pages that you want to copy.
    
    - To copy an individual landing page, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to it, and select **Copy to CMS**.
    - To copy multiple landing pages, select the landing pages, and from the dropdown under the table, select **Copy to CMS**. And then click **Go**.
    
    If a landing page includes a form, the form isn’t copied with the landing page. However, you can [copy an individual form to CMS separately](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_forms_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement forms for future marketing campaigns, copy the forms to a CMS Marketing workspace. When you copy a form, the folder permissions in Account Engagement don’t transfer to the CMS workspace.").
    
    When the copy is complete, you receive a confirmation email.

When you copy a landing page, be aware that the folder permissions in Account Engagement don’t transfer to the CMS workspace.

Also, if you notice missing HTML tags in your copied landing pages, contact Salesforce Customer Support to add the HTML tags to our internal allow list.

#### See Also

- [Enable Copy to CMS for Account Engagement Business Units](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_image_files_to_cms_setup.htm&release=264.0.0&type=5 "To let marketers use their Account Engagement marketing content for future marketing campaigns, enable copying assets to a CMS Marketing workspace in Salesforce. When you enable copying assets, a new content workspace is created.")
- [Copy Forms from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_forms_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement forms for future marketing campaigns, copy the forms to a CMS Marketing workspace. When you copy a form, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")