---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18518e2fd23e4cdd7d9ab5c0ffc848e52bad2e5043439325d61c975517a4ebd6
title: Create ESRS Disclosures Report by Using the Net Zero Cloud Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_esrs_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_esrs_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aae9d6ae70c5ae617f2ba20aebef90135abaa17644d8d2d7d4c75c17ff1ddb4a
description: Create disclosures that your company shares with external shareholders by using the disclosures template for European Sustainability Reporting Standards (ESRS) implemented on Disclosure and Compliance Hub.
products:
  - Net Zero
release: "264"
---
# Create ESRS Disclosures Report by Using the Net Zero Cloud Template

Create disclosures that your company shares with external shareholders by using the disclosures template for European Sustainability Reporting Standards (ESRS) implemented on Disclosure and Compliance Hub.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license. To edit Word documents, you need a Microsoft 365 license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d5687e77">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">To use the Disclosure and Compliance Hub:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">Disclosure and Compliance Hub User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">To generate disclosure documents:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">Omnistudio Admin or Omnistudio User and DocGen Designer</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">To generate disclosure reports using the Disclosure and Compliance Hub plugin
                for Microsoft 365:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5687e77 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

            </tr>
          </tbody>
        </table>

Confirm that your admin installed the Net Zero Cloud Disclosures for ESRS managed package. See [Install Net Zero Cloud Disclosures Managed Packages](https://help.salesforce.com/articleView?id=netzero_admin_install_disclosures_managed_packages.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Currently, not all ESRS quantitative data points are supported in our product. With each release, we plan to deliver additional ESRS data points and enhance existing components to meet the needs. Make your purchasing decisions based on products and features that are currently available.

For ‌best performance, Salesforce recommends limiting the total number of records retrieved by SOQL queries to 50,000 records per Apex transaction. See [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm).

## Create ESRS Disclosures Report by Using Omniscript Forms

Use the disclosures template for ESRS by using Omniscript forms to create the disclosures that your company shares with external shareholders.

1. Create a disclosure.
    1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
    2. Click **New**.
    3. Enter the disclosure name, status, and the period that the disclosure covers.
    4. Select **Environment, Social, and Governance** as the category.
    5. Select **ESRS** as the disclosure type.
    6. Select **Salesforce Template for ESRS** as the disclosure definition.
    7. Select **ESRS SFDC V1 Omniscript Mode** as the disclosure definition version.
        
        The disclosure definition version links to the Omniscript used for assessment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note You can replicate responses from previous year’s disclosures by selecting a disclosure from the Replicate Responses From list.
    8. Save your changes.
2. Set up the report details.
    1. Verify or select the start and end dates, and the account to report on, and click **Save & Next**.
    2. Select the material topics to report, and click **Save & Next**.
    3. Add your responses to the questions.
        
        Use Information Library to store reusable responses. You can also get the responses from Net Zero Cloud by clicking Get Data from Net Zero Cloud.
    4. Submit your responses.
        
        Net Zero Cloud stores your responses in an Assessment record.
3. To generate an ESRS report, open the disclosure record, and then select **Generate Document** from the actions menu.
4. On the Related tab, in the Notes & Attachments section, click the document.
5. To download the generated report, open the disclosure record, and click the disclosure document URL.
    
    The disclosure document URL takes a few seconds to appear. If the document URL doesn’t appear, refresh the page.

## Create ESRS Disclosures Report by Using Omniscript Forms and Microsoft 365 Word

Use the disclosures template for ESRS by using Omniscript forms and Microsoft Word to create the disclosures that your company shares with external shareholders.

1. Create a disclosure.
    1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
    2. Click **New**.
    3. Enter the disclosure name, status, and the dates that the disclosure covers.
    4. Select **Environment, Social, and Governance** as the category.
    5. Select **ESRS** as the disclosure type.
    6. Select **Salesforce Template for ESRS** as the disclosure definition.
    7. Select **ESRS SFDC V2 Hybrid Mode** as the disclosure definition version.
        
        The disclosure definition version links to the Omniscript and the global key associated with the DOCX template.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note You can replicate responses from previous year’s disclosures by selecting a disclosure from the Replicate Responses From list.
    8. Save your changes.
2. Set up the report details.
    1. Verify or select the start and end dates, and the account to report on, and click **Save & Next**.
    2. Verify and enter the report data sources, and click **Save & Next**.
    3. Select the topics based on the materiality assessment conducted in your organization, and click **Save & Next**.
        
        The materiality scores are based on the materiality assessment for the selected disclosure reporting period.
    4. To extract the data from Net Zero Cloud, select the report details, and click **Save & Next**.
    5. Submit your responses.
        
        Net Zero Cloud stores your responses in an Assessment record.
3. To open the disclosure document, in the In Progress section of the disclosure record, click **Launch External Document**.
4. Enter your responses in the Word document.
    
    To use a response from Information Library, search for it in the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. Insert the response into the document.
    
    See [Search and Insert Reusable Content From Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "To collect and organize information into a single source and use the information across multiple reports and disclosures use snippets from the Information Library. When you author your report, to reuse some of the information in the report across other reports, you can save the information as snippets in the Information Library. You can get approval from stakeholders on your ESG snippets and open a document to collaborate and reuse your snippets across reports.").
5. To view the generated report, open the disclosure record, and click the disclosure document URL.
    
    The disclosure document URL takes a few seconds to appear. If the document URL doesn’t appear, refresh the page.