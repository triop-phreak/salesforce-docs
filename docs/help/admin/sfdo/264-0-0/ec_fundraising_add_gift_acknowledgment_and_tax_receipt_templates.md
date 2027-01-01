---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee298abda6105d3034649d9f04d0e4876ec7540b43fe8656f66d02a949b97f8b
title: Add Gift Acknowledgment and Tax Receipt Templates in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_add_gift_acknowledgment_and_tax_receipt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_gift_acknowledgment_and_tax_receipt_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48982f7d02414da772075194e07970065cf59d5d07517574722922b0aaed7a76
description: Add gift acknowledgment and tax receipt templates to generate your gift receipt letters.
products:
  - Education Cloud
release: "264"
---
# Add Gift Acknowledgment and Tax Receipt Templates in Education

Add gift acknowledgment and tax receipt templates to generate your gift receipt letters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76471e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d76471e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d76471e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76471e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76471e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76471e90 ">To create gift acknowledgment and tax receipt templates:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d76471e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education
                  Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure to [provision and set up Document Generation](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_gift_acknowledgments.htm&release=264.0.0&type=5 "Enable server-side documentation generation to automatically generate gift acknowledgement and tax receipt documents.").

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Create Template**.
3. Click **Upload Files** and select a template file that is customized for your org.
4. Click **Done** when the file upload is complete.
5. Enter these details in the Template Details pane:
    1. Enter a name for your template without any spaces between the words. For example, AcknowledgementReceipt.
    2. Select the type of template you’re creating.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note The template type is usually the default entry of Microsoft Word.
    3. In **Token Mapping**, retain the default entry of JSON.
    4. Save your changes.
6. To make this template available for your use, click **Activate**.
7. From the App Launcher, find and select **Files**.
8. Open **Libraries** and select DocGen Document Template Library.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note
    
    If you don’t see the DocGen Document Template Library in the Libraries tab, add the Salesforce CRM Content User to your user profile and save your changes.
9. Click **Manage Members**.
10. Under Add Members, select **Public Groups** and give them Viewer access.
    
    You can also add yourself as a single person (as opposed to only being part of a public group) with Library Administrator access.