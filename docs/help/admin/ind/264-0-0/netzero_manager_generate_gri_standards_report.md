---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dae28100b4dda4484258c82a4b8345f0ff0b40cd26a7e0df66fed7b6ef181bb
title: Create GRI Disclosures Report by Using the Net Zero Cloud Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_gri_standards_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_gri_standards_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668fbb7a5a2e5a17672ea3cbdc81d4c8282cd8297f5a18fcae7858b8f01e83f6
description: Create disclosures that your company shares with external shareholders by using the disclosures template for GRI standards implemented on Disclosure and Compliance Hub. You can include the disclosures report in your GRI Standards report.
products:
  - Net Zero
release: "264"
---
# Create GRI Disclosures Report by Using the Net Zero Cloud Template

Create disclosures that your company shares with external shareholders by using the disclosures template for GRI standards implemented on Disclosure and Compliance Hub. You can include the disclosures report in your GRI Standards report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d45796e73">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45796e73 ">To use the Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45796e73 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45796e73 ">To generate disclosure documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45796e73 ">Omnistudio Admin or Omnistudio User and DocGen Designer</td>

          </tr>
        </tbody>
      </table>

Confirm that your admin installed the Net Zero Cloud Disclosures For GRI Standards managed package. See [Install Net Zero Cloud Disclosures Managed Packages](https://help.salesforce.com/articleView?id=netzero_admin_install_disclosures_managed_packages.htm&language=en_US).

For ‌best performance, Salesforce recommends limiting the total number of records retrieved by SOQL queries to 50,000 records per Apex transaction. See [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm).

1. Create a disclosure.
    1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
    2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
    3. Click **New**.
    4. Enter the disclosure name, status, and the dates that it covers.
    5. From the Category dropdown, select **Environment, Social, and Governance**.
    6. From the Disclosure Type dropdown, select **GRI Standards**.
    7. From the Disclosure Definition dropdown, select **Salesforce Template for GRI Standards**.
    8. From the Disclosure Definition Version dropdown, select **GRI SFDC 2023 V2**.
        
        The disclosure definition version links to the Omniscript used for assessment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note GRI SFDC 2023 V1 is no longer supported.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note In this package, you can’t replicate responses from previous year’s disclosures by using **Replicate Responses From**.
    9. Save your changes.
2. Complete the questionnaire.
    1. In the questionnaire displayed by using the Omniscript runtime, select the disclosure from where you can copy responses, and click **Next**.
    2. Enter the disclosure reporting period details, and click **Next**.
    3. Select the topics, and click **Next**.
    4. Add your responses to the questions.
        
        You can use Information Library to store reusable responses. You can also get the responses from Net Zero Cloud by clicking **Get Data**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note To get responses from Net Zero Cloud, you must have at least one annual emissions inventory that isn’t associated with an account for the selected year.
    5. Submit your responses.
        
        Net Zero Cloud stores your responses in an Assessment record.
3. To generate a GRI report, open the disclosure record, and then from the actions menu, select **Generate Document (V2)**.
4. To view the generated report, open the assessment record, and on the Related tab, in the Notes & Attachments section, click the document.
5. To download the generated report, open the disclosure record, and click the disclosure document URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The disclosure document URL takes a few seconds to appear. If the document URL does not appear, refresh the page.