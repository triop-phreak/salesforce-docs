---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e05c42b4a7aa5669403aff4387b21c31b382b45a3f65f44153958250a54b4406
title: Configure RFM Scoring in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_set_up_rfm_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_rfm_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b69513bc372eea847b3688115e91d6c94e567e312ea5fd247037cf4898362840
description: Salesforce Admins can set up RFM scoring in the Fundraising settings. These settings are used by the RFM Score Calculation data processing engine definition to create the scores. You can run this data processing job manually from Settings, but the recommended method is to run the job on a schedule.
products:
  - Education Cloud
release: "264"
---
# Configure RFM Scoring in Education

Salesforce Admins can set up RFM scoring in the Fundraising settings. These settings are used by the RFM Score Calculation data processing engine definition to create the scores. You can run this data processing job manually from Settings, but the recommended method is to run the job on a schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21582e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21582e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21582e40 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21582e88">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21582e91">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21582e88 ">To configure RFM scoring:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d21582e91 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter RFM, and then select **Recency, Frequency, Monetary Value (RFM) Score**.
2. Click **Configure Scoring**.
3. Set the number of fields to use as sources for each scoring method and click **Next**.
4. Configure the recency score.
    1. Set a destination object and field where the calculated score is stored.
        
        For example, choose Donor Gift Summary as the object and Recency Score as the field to have the RFM Data Processing Job write the recency score to the Donor Gift Summary in the Recency Score field.
    2. Select the objects and fields to use as sources for the recency score.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note The source object selected for the recency score, is also used as the source object for the frequency and monetary value score. Use fields that contain aggregated data (like rollups or fields with data that is calculated) as the source fields. Use fields that have the same units of measure for the source fields, because the RFM calculation doesn't perform conversions.
    3. Set what percentage of the total recency score each of the sources provides.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note Use only whole numbers for the percent field. This percent indicates the weight that each of the field values have toward the total recency score. For example, if you have two source fields, and one is weighted at 80% and the other is weighted at 20%, the total recency score is calculated as 0.8\*A + 0.2\*B = total recency score.
    4. To relate the source objects to the destination object, select related fields that are lookups for the destination object.
        
        If the source and destination objects are the same, the related lookup field defaults to ID.
    5. Click **Next**.
5. Configure the frequency score.
6. Configure the monetary value score.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note The monetary score can be in any currency, as long as the data used to source the score is consistent.
7. Set the destination for the composite RFM score and click **Next**.
    
    For example, select Donor Gift Summary for the destination object and Composite RFM Score for the destination field.
8. Select the number of ranges to include for each of the score components and click **Next**.
    
    For example, if you select 3, the scores are calculated in three groups.
9. Set the ranges for how recently the donor donated during a specified time frame and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Set the ranges in ascending order where the first range is the best scoring range and the last range is the worst scoring range. Range values can’t overlap or be duplicated. Ranges can be set with integers from zero to infinity.
10. Set the number of donations for each range of the frequency score and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Set the ranges in descending order, where the first range has the most donations and the last range has the least. Range values can’t overlap or be duplicated. Ranges can be set with integers from zero to infinity.
11. Set the amount donors have given for each range of the monetary value score and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Set the ranges in descending order, where the first range has the largest amount and the last range has the least amount donated. Range values can’t overlap or be duplicated. Ranges can be set with integers from zero to infinity.
12. Review your settings, and then save your work.