---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d213fd0b619f84a9b541861087e0f481f8f848166336355c89941438bff64da8
title: Enable Copy to CMS for Account Engagement Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_copy_image_files_to_cms_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_image_files_to_cms_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74053c38bae6770f6cf85b9250f5157f48a8de68d146388d8c85002ff565d2b1
description: To let marketers use their Account Engagement marketing content for future marketing campaigns, enable copying assets to a CMS Marketing workspace in Salesforce. When you enable copying assets, a new content workspace is created.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Copy to CMS for Account Engagement Business Units

To let marketers use their Account Engagement marketing content for future marketing campaigns, enable copying assets to a CMS Marketing workspace in Salesforce. When you enable copying assets, a new content workspace is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113484e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113484e74 ">To enable copying marketing content to a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113484e74 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113484e74 ">To copy marketing assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113484e74 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. In Marketing Setup, enter Copy to CMS in the Quick Find box and select **Copy to CMS**.
2. Next to the business unit that you want to grant access to, from the dropdown menu, select **Enable**.
    
    After you enable Copy to CMS, a new Marketing CMS workspace named “Content Workspace for Marketing Cloud Account Engagement - Copied Content - \[business unit name\]” is created. The B2BMA Integration user is added as a contributor to the workspace.
    
    To avoid issues with copying content, don’t change the workspace name. If you remove the B2BMA Integration user as a contributor, you can’t copy marketing assets to the workspace.

- **[When to Use Copy to CMS with Account Engagement Marketing Assets](https://help.salesforce.com/s/articleView?id=mktg.mcae_when_to_use_copy_to_cms.htm&release=264.0.0&type=5)**  
    Prepare your Account Engagement marketing assets for use in the Salesforce content builder. Before you copy your Account Engagement forms and emails to CMS, review which elements are copied.

#### See Also

- [Copy Files from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_image_files_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement files for future marketing campaigns, copy the files to a CMS Marketing workspace. When you copy a file, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")
- [Copy Sent Emails from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_emails_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement emails for future marketing campaigns, copy the emails to a CMS Marketing workspace. When you copy an email, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")
- [Copy Forms from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_forms_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement forms for future marketing campaigns, copy the forms to a CMS Marketing workspace. When you copy a form, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")
- [When to Use Copy to CMS with Account Engagement Marketing Assets](https://help.salesforce.com/s/articleView?id=mktg.mcae_when_to_use_copy_to_cms.htm&release=264.0.0&type=5 "Prepare your Account Engagement marketing assets for use in the Salesforce content builder. Before you copy your Account Engagement forms and emails to CMS, review which elements are copied.")