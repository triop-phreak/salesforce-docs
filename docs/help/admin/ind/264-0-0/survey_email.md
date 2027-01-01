---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f2879c7a155715a8eff213c1368c45c32b1b0f41dfb8f7faddc29d521eea96
title: Create Email Invitations for Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/survey_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.survey_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac29b9b80469707d8eccfa8ef25ad1842ddebc0c1df51b7e796f4ff390ee86c
description: Create a Survey Email Branding configuration to customize the email that patients or members receive when care coordinators invite them to take a survey.
products:
  - Health
release: "264"
---
# Create Email Invitations for Surveys

Create a Survey Email Branding configuration to customize the email that patients or members receive when care coordinators invite them to take a survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174247e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174247e66 ">To generate email invitations on surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174247e66 ">
              <p>Read on Surveys</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Create and Read on Survey
                Invitations</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a comma-separated template file containing the basic metadata for your outgoing invitation.
    
    Include these fields. You can copy and paste this data into a spreadsheet app.
    
    | DeveloperName | MasterLabel | FromEmailAddress | Subject | Body |
    | --- | --- | --- | --- | --- |
    | Example | Example | example@example.com | Questions for you | Please answer these important questions! |
2. To include images in your email, add two more columns to your CSV file.
    
    | FooterImageId | HeaderImageId |
    | --- | --- |
    | ID of a content asset for the bottom of your email | ID of a content asset for the top of your email |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Use the file selector in Experience Builder to upload your image files as content assets. Each content asset has an ID, which works as a link to that asset.
3. Use Data Loader to upload the CSV file and map the columns to the Health Cloud fields.

#### See Also

- [Create Asset Files](https://support.salesforce.com/articleView?id=community_builder_find_create_assets.htm)
- [Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)