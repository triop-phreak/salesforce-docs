---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f92f53fedb2ee9c15196e984eee89bcdee1c63b2183bce22e6c2cd88178111eb
title: Add Gift Acknowledgment and Tax Receipt Templates in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_gift_acknowledgment_and_tax_receipt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_gift_acknowledgment_and_tax_receipt_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98b4ddf2cdf9db441cadbcff86905bbf0d7c0aba4d2ae3609ad76e64681e3bfe
description: Add gift acknowledgment and tax receipt templates to generate your gift receipt letters.
products:
  - Nonprofit
release: "264"
---
# Add Gift Acknowledgment and Tax Receipt Templates in Nonprofit

Add gift acknowledgment and tax receipt templates to generate your gift receipt letters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37190e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37190e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d37190e42 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37190e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37190e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37190e87 ">To create gift acknowledgment and tax receipt templates:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d37190e90 ">
              <p style="margin-bottom:0;" dir="ltr">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure to [provision and set up Document Generation](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_set_up_gift_acknowledgments.htm&release=264.0.0&type=5 "Enable server-side documentation generation to automatically generate gift acknowledgement and tax receipt documents.").

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Create Template**.
3. Click **Upload Files** and select a template file that is customized for your org.
4. Click **Done** when the file upload is complete.
5. Enter these details in the Template Details pane:
    1. Enter a name for your template without any spaces between the words. For example, AcknowledgementReceipt.
    2. Select the type of template you’re creating.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
        
        Note The template type is usually the default entry of Microsoft Word.
    3. In **Token Mapping**, retain the default entry of JSON.
    4. Save your changes.
6. To make this template available for your use, click **Activate**.
7. From the App Launcher, find and select **Files**.
8. Open **Libraries** and select DocGen Document Template Library.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note
    
    If you don’t see the DocGen Document Template Library in the Libraries tab, add the Salesforce CRM Content User to your user profile and save your changes.
9. Click **Manage Members**.
10. Under Add Members, select **Public Groups** and give them Viewer access.
    
    You can also add yourself as a single person (as opposed to only being part of a public group) with Library Administrator access.