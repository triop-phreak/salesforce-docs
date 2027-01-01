---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d76e38ae69fc47841b5e709cd55ade298a035e0a2b1f50cfbf552a8083cd92f8
title: Clone Templates for Fundraising Data Rollups and Lists in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_start_configure_new_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_start_configure_new_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 204f57dc70c4252522e42f5c60d2b30afc534078c4f485ab0c66b1f345590962
description: Create Actionable Lists and Fundraising rollups and summaries with Data Pipelines and Data Processing Engine.
products:
  - Education Cloud
release: "264"
---
# Clone Templates for Fundraising Data Rollups and Lists in Education

Create Actionable Lists and Fundraising rollups and summaries with Data Pipelines and Data Processing Engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162035e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d162035e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d162035e40 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162035e88">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162035e91">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162035e88 ">To clone and activate Fundraising DPE templates:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d162035e91 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks:

- To create and run Data Processing Engine definitions, [enable Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.enable-data-pipelines.htm&language=en_US). The Data Processing Engine increases processing power and data manipulation.
- To set up Fundraising with DPE, clone the DonorGiftSummary, GiftDesignation, OutreachSummary, and Fundraising Account Actionable List templates and run them.
- To run the DonorGiftSummary, OutreachSummary, or GiftDesignation template on Data Cloud instead of CRM Analytics, make sure your org has a Data Cloud Starter license and Data Cloud enabled.
- Assign the Fundraising Access permission set to the Analytics Cloud Integration User.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The DonorGiftSummary, OutreachSummary, and GiftDesignation templates each have two versions: one that runs on CRM Analytics and one that runs on Data Cloud. Use the Data Cloud version if your data volume exceeds CRM Analytics processing limits. The Fundraising Account Actionable List template is available only on CRM Analytics.

1. From Setup, in the Quick Find box, enter data processing, and then select **Data Processing Engine**.
2. From the Data Processing Engine Definitions list, open the DonorGift Summary template.
    
    Select the Data Cloud version of the template if your org runs rollups on Data Cloud.
3. Click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/show_actions.png) and select **Save As**.
4. Give a name to the new template and make sure that the API Name populates from the Name field.
5. Save the cloned template.
6. Click **Activate**.
    
    By default, Salesforce recalculates your rollups nightly and you can customize the schedule in Data Processing Engine.
7. Click **Run Definition**, and click **Next**.
8. Enter the date values for the calendar input variables, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note For example: if you're setting up rollups in the year 2024, enter 1/1/2024 for This Year, 1/1/2023 for Last Year, and 1/1/2022 for Two Years Ago.
9. If you want to keep a record for troubleshooting, select **Show output record count for nodes**.
    
    You can select up to 10 nodes to track.
10. Click **Run Definition**.
11. Similarly, clone the Gift Designation, Outreach Summary, and Fundraising Account Actionable List templates.

You can set up Flows to run the Data Processing Engine definitions automatically. To set up gift commitment rollup calculations, [schedule a gift commitment batch processing job](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_schedule_gift_commitment_processing_batch_jobs.htm&release=264.0.0&type=5 "Enter large volumes of gift commitments at one time to improve efficiency and data accuracy. Run batch jobs with a flow to update commitment records based on transactions, schedules, and other parameters.").