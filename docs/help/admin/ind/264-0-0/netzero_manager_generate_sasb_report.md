---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3736f7cdbaebefdf7c67252611ae0dad0a109e1c325e3a3ed7a88c7658391f3
title: Create SASB Disclosures Report by Using the Net Zero Cloud Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_sasb_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_sasb_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d1228f23f5c791312fa81d10fdcf8d15fb19c4ae5d88420638e01776e13de5
description: Create disclosures that your company shares with external shareholders by using the disclosures template for SASB implemented on Disclosure and Compliance Hub. You can include the disclosures report in your SASB report.
products:
  - Net Zero
release: "264"
---
# Create SASB Disclosures Report by Using the Net Zero Cloud Template

Create disclosures that your company shares with external shareholders by using the disclosures template for SASB implemented on Disclosure and Compliance Hub. You can include the disclosures report in your SASB report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d47158e73">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47158e73 ">To use the Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47158e73 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47158e73 ">To generate disclosure documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47158e73 ">Omnistudio Admin or Omnistudio User and DocGen Designer</td>

          </tr>
        </tbody>
      </table>

Confirm that your admin installed the Net Zero Cloud Disclosures for SASB managed package. See [Install Net Zero Cloud Disclosures Managed Packages](https://help.salesforce.com/articleView?id=netzero_admin_install_disclosures_managed_packages.htm&language=en_US).

For ‌best performance, Salesforce recommends limiting the total number of records retrieved by SOQL queries to 50,000 records per Apex transaction. See [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm).

1. Create a disclosure.
    1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
    2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
    3. Click **New**.
    4. Enter the disclosure name, status, and the dates that it covers.
    5. From the Category dropdown, select **Environment, Social, and Governance**.
    6. From the Disclosure Type dropdown, select **SASB**.
    7. From the Disclosure Definition dropdown, select **Salesforce Template for SASB Financials Sector**.
    8. Select the related disclosure definition version.
        
        The disclosure definition version links to the Omniscript used for assessment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note In this package, you can’t replicate responses from previous year’s disclosures by using **Replicate Responses From**.
    9. Save your changes.
    10. Repeat these steps for the Salesforce templates for SASB Consumer Goods Sector, SASB Services Sector, and SASB Technology and Communications Sector.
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
3. To generate a SASB report, open the disclosure record, and then from the actions menu, select **Generate Document**.
4. To view the generated report, open the assessment record, and on the Related tab, in the Notes & Attachments section, click the document.
5. To download the generated report, open the disclosure record, and click the disclosure document URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The disclosure document URL takes a few seconds to appear. If the document URL does not appear, refresh the page.

- **[SASB Sectors and Their Industries](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_sasb_sectors_and_their_industries.htm&release=264.0.0&type=5)**  
    SASB Standards help you identify and standardize disclosures for the sustainability issues most relevant to investor decision-making.