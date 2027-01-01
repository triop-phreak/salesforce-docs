---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85051763713a0d69c77111477199c8efdaa5c18c9928c4671c28ee997b5025fe
title: Create an Einstein Bot Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_block_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_block_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 214b71dd5656519761d9badc5442f62da9deb6008bf74c8a83cb0ffbf0543fb9
description: Create an Einstein bot block to share specific functions inside your bot with other bots. You can package bot templates and share them between orgs or on AppExchange.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create an Einstein Bot Block

Create an Einstein bot block to share specific functions inside your bot with other bots. You can package bot templates and share them between orgs or on AppExchange.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51896e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51896e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51896e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

A block can be built for either standard or enhanced bot types, but not both in the same block. To learn more about enhanced bots, see [Set Up Enhanced Bots](https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced.htm&release=264.0.0&type=5 "Build more secure, more personalized conversational experiences with Enhanced Bots. Connect an enhanced bot to enhanced Messaging channels, including Enhanced Chat and enhanced third-party channels, and to Slack and the Einstein Bots API. Leverage the flexibility of Omni-Channel Flow and powerful business rules to route conversations to and from a bot. Plus, add rich content such as files to your bot conversations—no workarounds required.").

1. From the Einstein Bots main page, go to the Blocks tab.
2. To launch the template setup flow, click **New Block**.
3. Specify your block’s name, primary language and any secondary languages, and the type of bot you want to create from your template. Optionally, you can add a permission set to your block so any bots that import your block have access to required resources, such as objects and flows. Add a description and then click **Next**.
    
    ![Give your new block a name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_block_new_name.png)
4. Give a name to the first dialog in your block. All blocks must include at least one dialog.
    
    ![Create a dialog to work with your new block.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_block_new_dialog.png)
5. Click **Finish**.
    
    The Einstein Bot Builder opens to the new block and dialog.

- **[Create a Block from a Dialog Group](https://help.salesforce.com/s/articleView?id=service.bots_service_block_dialog_group.htm&release=264.0.0&type=5)**  
    Export a dialog group as the basis for a bot block. You can package bot blocks and share them between orgs or on AppExchange.
- **[Package an Einstein Bot Block](https://help.salesforce.com/s/articleView?id=service.bots_service_block_package.htm&release=264.0.0&type=5)**  
    Create a managed package to share your bot blocks between orgs or on AppExchange.