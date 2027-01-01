---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a0fe8f8504195c963683e11754f8c3654f0b634f25b84ebe10190b680a2a8f0
title: Clone Templates for Fundraising Data Rollups and Lists in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_start_configure_new_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_start_configure_new_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0a431dc1c6b01e2c0335e737fbfa17f715653a81edc77a9d99c619c129a61e5
description: Create Actionable Lists and Fundraising rollups and summaries with Data Pipelines and Data Processing Engine.
products:
  - Nonprofit
release: "264"
---
# Clone Templates for Fundraising Data Rollups and Lists in Nonprofit

Create Actionable Lists and Fundraising rollups and summaries with Data Pipelines and Data Processing Engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8467e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8467e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8467e40 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8467e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8467e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8467e85 ">To clone and activate Fundraising DPE templates:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8467e88 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks:

- To create and run Data Processing Engine definitions, [enable Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.enable-data-pipelines.htm&language=en_US). The Data Processing Engine increases processing power and data manipulation.
- To set up Fundraising with DPE, clone the DonorGiftSummary, GiftDesignation, OutreachSummary, and Fundraising Account Actionable List templates and run them.
- To run the DonorGiftSummary, OutreachSummary, or GiftDesignation template on Data Cloud instead of CRM Analytics, make sure your org has a Data Cloud Starter license and Data Cloud enabled.
- Assign the Fundraising Access permission set to the Analytics Cloud Integration User.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note The DonorGiftSummary, OutreachSummary, and GiftDesignation templates each have two versions: one that runs on CRM Analytics and one that runs on Data Cloud. Use the Data Cloud version if your data volume exceeds CRM Analytics processing limits. The Fundraising Account Actionable List template is available only on CRM Analytics.

1. From Setup, in the Quick Find box, enter data processing, and then select **Data Processing Engine**.
2. From the Data Processing Engine Definitions list, open the DonorGift Summary template.
    
    Select the Data Cloud version of the template if your org runs rollups on Data Cloud.
3. Click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/show_actions.png) and select **Save As**.
4. Give a name to the new template and make sure that the API Name populates from the Name field.
5. Save the cloned template.
6. Click **Activate**.
    
    By default, Salesforce recalculates your rollups nightly and you can customize the schedule in Data Processing Engine.
7. Click **Run Definition**, and click **Next**.
8. Enter the date values for the calendar input variables, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note For example: if you're setting up rollups in the year 2024, enter 1/1/2024 for This Year, 1/1/2023 for Last Year, and 1/1/2022 for Two Years Ago.
9. If you want to keep a record for troubleshooting, select **Show output record count for nodes**.
    
    You can select up to 10 nodes to track.
10. Click **Run Definition**.
11. Similarly, clone the Gift Designation, Outreach Summary, and Fundraising Account Actionable List templates.

You can set up Flows to run the Data Processing Engine definitions automatically. To set up gift commitment rollup calculations, [schedule a gift commitment batch processing job](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_schedule_gift_commitment_processing_batch_jobs.htm&release=264.0.0&type=5 "Enter large volumes of gift commitments at one time to improve efficiency and data accuracy. Run batch jobs with a flow to update commitment records based on transactions, schedules, and other parameters.").