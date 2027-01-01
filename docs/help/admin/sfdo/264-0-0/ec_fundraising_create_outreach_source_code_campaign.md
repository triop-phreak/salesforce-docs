---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7099236cc89e0d0c3abfba18ce392964b3c4f7a5d039b01e537bd2f89844cae
title: Create Outreach Source Codes for a Campaign in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_outreach_source_code_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_outreach_source_code_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d46b97e2e6257f5c1b574dad3538a8c4d036f83c50a599821fe995769394555f
description: Enhance your campaign management by using outreach source codes to track each appeal of a campaign with details about audience and outreach methods. Salesforce streamlines the creation of source codes, significantly reducing manual entry errors, and improving consistency across campaigns. Marketers can now dedicate more time to strategic campaign planning, ensuring better reporting accuracy and overall campaign effectiveness.
products:
  - Education Cloud
release: "264"
---
# Create Outreach Source Codes for a Campaign in Education

Enhance your campaign management by using outreach source codes to track each appeal of a campaign with details about audience and outreach methods. Salesforce streamlines the creation of source codes, significantly reducing manual entry errors, and improving consistency across campaigns. Marketers can now dedicate more time to strategic campaign planning, ensuring better reporting accuracy and overall campaign effectiveness.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166584e38">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d166584e38 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d166584e38 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166584e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166584e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166584e87 ">To create a outreach source codes:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d166584e90 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education
                  Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Single Outreach Source Code

Track the effectiveness of a campaign message by using an outreach source code attached to the message.

1. Create a campaign or open an existing campaign.
2. From the campaign page, click ![Show more](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/actions_menu.png) and select New Outreach Source Code. Or, go to Outreach Source Codes, and click **New**.
3. Enter details for the new outreach source code.
    1. Give a descriptive name.
    2. If source code generation isn't enabled, enter a unique source code.
        
        If source code generation is enabled, the source code can't be edited.
    3. In Campaign, search for and select the campaign that the source code is tied to.
    4. In Usage Type, specify the usage of the outreach source code. This field defaults to Fundraising.
    5. Indicate if the source code is active.
    6. In Audience Count, enter the number of person accounts, contacts, and businesses in the audience.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note If you performed segmentation in Data Cloud, the focus segment appears in the Outreach Source Code, and it shows a lookup to the market segment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).
4. Save your work.
    
    The outreach source code is now available to be applied to the donations received via this fundraising effort.

## Create Multiple Outreach Source Codes

Save time and effort by creating the outreach source codes for all campaign messages at once.

1. From the Campaign page, in the Bulk Outreach Source Code pane, click **Create Bulk Outreach Source Codes**.
2. Select the type of message you intend to use for this batch of outreach source codes.
3. Enter the number of messages you plan to send via the selected channel type.
4. To create source codes for different types of messages for the campaign, click **Add Message Channel** and repeat the previous steps.
    
    There's a limit of 200 messages per batch.
5. When all message types and number of messages for each message channel are listed, click **Next**.
6. In the table, double-click any empty cells to enter the outreach information.
    1. To add, remove, or change columns in this table, adjust the columns in the Bulk Outreach Source Codes component in the Lightning App Builder. Save and activate the page as an app default.
    2. If the Bulk Outreach Source Codes component is configured to include Message Title and Message Content, enter the message text into the table before you generate the source codes.
    3. To see any change made to the Bulk Outreach Source Codes component in the Lightning App Builder, refresh the Campaign page.
7. Click **Generate Source Code**.
8. If all rows of the table are completed correctly, click **Save**.
9. On the Campaign page, scroll to find the Outreach Source Codes pane.
    
    This lists the codes you created for this campaign. You can also create source codes and edit or delete the source codes in this pane. If you don’t see this pane, add the Bulk Outreach Source Codes component to the Campaign page layout in the Lightning App Builder.

## Add the Outreach Source Code Message

To keep your campaign messaging organized and well-documented, add your message content to the outreach source code.

Creating the source code is only the beginning of using outreach source codes with a campaign. These codes serve as identifiers that help you track the performance of each message. After you create the outreach source codes for a campaign, add the message that's associated with each code. Or, if you're creating outreach source codes in bulk, add the message, title, content, and channel information by filling out those cells in the bulk creation table.

1. From the Outreach Source Codes pane on the Campaign page, click the source code that you want to craft a message for.
2. On the outreach source code page, under the Message Details heading, enter the message content.
    1. Enter the message title.
    2. Enter the message content.
    3. Enter the message channel platform account.
        
        For example, enter your Facebook account for a Facebook digital ad outreach message.
    4. Enter the date that this message is sent.
3. Save your work.

## Add Interest Tags to Outreach Source Codes

Enhance donor segmentation by assigning interest tags to outreach source codes. Interest tags improve the visibility and organization of audience information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you’re unable to add interest tags, check if interest tags are enabled on the Outreach Source Code object. To use interest tags with source codes, the interest tags must be enabled.

1. From the Outreach Source Code record page, in the Interest Tags pane, search or browse for interest tags.
2. Add the relevant interest tags to the source code.

SEE ALSO

- [Create or Edit a Campaign](https://help.salesforce.com/s/articleview?id=sales.campaigns_edit.htm&type=5)
- [Campaign Fields](https://help.salesforce.com/s/articleview?id=sales.campaigns_fields.htm&type=5)
- [Get to Know Salesforce Campaigns](https://help.salesforce.com/s/articleview?id=sales.campaigns_def.htm&type=5)
- [Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_interest_tags.htm&type=5&language=en_US)
- [Enable Features that Enhance Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enable_features_that_enhance_fundraising.htm&release=264.0.0&type=5 "Set up the components and tools that give you deeper insight into your Fundraising data and provide robust automation around Fundraising processes.")