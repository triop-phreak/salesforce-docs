---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2a71dcfde1e2b66dab30bb422a008e043f3ef9446c7410feaf4e81cd924a90
title: Copy Marketing Assets Between Account Engagement Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_copy_business_unit_marketing_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_business_unit_marketing_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c1f5fdc8d9a514e746db7a9c10cd2a92882d0fdfb1efd69908376758d3926c8
description: Share marketing assets, such as email templates, files, custom fields, and custom redirects, across business units without manually recreating them.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Copy Marketing Assets Between Account Engagement Business Units

Share marketing assets, such as email templates, files, custom fields, and custom redirects, across business units without manually recreating them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58220e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">To manage access to Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">To build and test a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58220e71 ">Run Flow</td>

          </tr>
        </tbody>
      </table>

Before starting, add the Flow Lightning component to a Campaign page. If your Campaigns don’t have the required Flow component, see [Add a Flow to a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&language=en_US).

Also, make sure to activate any remote sites needed to share your marketing assets.

1. From Setup, in the Quick Find box, enter Flow.
2. Under Process Automations, select **Flows**.
3. Click **Account Engagement Bulk Asset Copy Flow**.
4. From the Flow Builder, click **Run**.
5. Under Select Business Units, choose the Source Business Unit to copy marketing assets from and the Destination Business Unit to add marketing assets to, and then click **Next**.
    
    If you’re copying between Sandbox business units, choose the Named Credentials first, click **Next**, and then choose the Source and Destination Business Units.
6. Select the assets you want to copy from the Source Business Unit, and then click **Next**.
7. Confirm you’ve selected the assets you want to copy, and then click **Next**.
8. Click **Finish**.

To find the copied marketing assets, go to your Destination Business Unit.

#### See Also

- [Enable Copy to CMS for Account Engagement Business Units](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_image_files_to_cms_setup.htm&release=264.0.0&type=5 "To let marketers use their Account Engagement marketing content for future marketing campaigns, enable copying assets to a CMS Marketing workspace in Salesforce. When you enable copying assets, a new content workspace is created.")
- [Copy Files from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_image_files_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement files for future marketing campaigns, copy the files to a CMS Marketing workspace. When you copy a file, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")
- [Copy Sent Emails from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_emails_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement emails for future marketing campaigns, copy the emails to a CMS Marketing workspace. When you copy an email, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")
- [Copy Forms from Your Account Engagement Business Unit to a CMS Workspace](https://help.salesforce.com/s/articleView?id=mktg.mcae_copy_forms_to_cms.htm&release=264.0.0&type=5 "To use your Account Engagement forms for future marketing campaigns, copy the forms to a CMS Marketing workspace. When you copy a form, the folder permissions in Account Engagement don’t transfer to the CMS workspace.")