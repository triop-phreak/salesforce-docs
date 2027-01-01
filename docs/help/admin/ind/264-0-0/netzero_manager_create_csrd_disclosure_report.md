---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df51a944a69799cf8d19a4aad671eefd674ab7037141f85f0557c326bf48640b
title: Create CSRD Disclosures Report by Using the Net Zero Cloud Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_csrd_disclosure_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_csrd_disclosure_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d9f622126aa9aade6e21f98eacf9a6d01bec962a599438c5eb4ca76f8757369
description: Create disclosures that your company shares with external shareholders by using the disclosures template for Corporate Sustainability Reporting Directive (CSRD) implemented on Disclosure and Compliance Hub.
products:
  - Net Zero
release: "264"
---
# Create CSRD Disclosures Report by Using the Net Zero Cloud Template

Create disclosures that your company shares with external shareholders by using the disclosures template for Corporate Sustainability Reporting Directive (CSRD) implemented on Disclosure and Compliance Hub.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d20279e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">To use the Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">To generate disclosure documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">Omnistudio Admin or Omnistudio User and DocGen Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">To generate disclosure reports by using the Disclosure and Compliance Hub plugin for
              Microsoft 365 Word:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">Disclosure and Compliance Hub
              plugin
              for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 "> To generate disclosure reports by using the Disclosure and Compliance Hub plugin for Google Docs:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e80 ">Disclosure and Compliance Hub plugin for Google Docs</td>
          </tr>
        </tbody>
      </table>

Before you author CSRD disclosures by using the hybrid mode (Omniscript forms and Microsoft Word or Omniscript forms and Google Docs), complete these prerequisites.

- To author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub add-in, [establish a secure connection between Salesforce and the Microsoft 365 add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&language=en_US).
- To author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub add-in, [establish a secure connection between Salesforce and the Google Docs add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_google_docs_with_salesforce_for_net_zero_cloud.htm&language=en_US).
- To generate disclosure reports with the Salesforce Disclosure and Compliance Hub add-in for Google Docs, select **Google Docs** for Get Disclosure and Compliance Hub Plugin. To edit Google Doc documents, you need a Google developer account.
- To generate disclosure reports with the Salesforce Disclosure and Compliance Hub add-in for Microsoft 365 Word, select **Microsoft 365 Word** for Get Disclosure and Compliance Hub Plugin. To edit Word documents, you need a Microsoft 365 license.
    
    See [Enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Currently, not all CSRD quantitative data points are supported in Net Zero Cloud. With each release, we plan to deliver additional CSRD data points and enhance existing components to meet the needs. Make your purchasing decisions based on products and features that are currently available.

## Create CSRD Disclosures Report in Hybrid Mode

Use the disclosures template for CSRD by using the hybrid mode (Omniscript forms and Microsoft Word or Omniscript forms and Google Docs) to create the disclosures that your company shares with external shareholders.

1. Create a disclosure.
    1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
    2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
    3. Click **New**.
    4. Enter the disclosure name, status, and the period that the disclosure covers.
    5. From the Category dropdown, select **Environment, Social, and Governance**.
    6. From the Disclosure Type dropdown, select **CSRD Standards**.
    7. From the Disclosure Definition dropdown, select **Salesforce Template for CSRD**.
    8. From the Disclosure Definition Version dropdown, select the latest template.
        
        The disclosure definition version depends on your [selection for the Get Disclosure and Compliance Hub Plugin setting](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US). The disclosure definition version links to the Omniscript and the global key associated with the document template. The Omniscript uses information from the [related Net Zero Cloud objects](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_csrd_disclosure_report.htm&release=264.0.0&type=5 "A disclosure definition version links to an Omniscript and the global key associated with a document template. The document template contains questions from Net Zero Cloud objects.").
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note You can replicate responses from previous year’s disclosures by selecting a disclosure from the Replicate Responses From list.
    9. Save your changes.
2. Set up the report details.
    1. Verify or select the start and end dates, and the account related to the annual emissions inventory for the reporting year, and click **Save & Next**.
        
        To consolidate environmental, social, and governance metrics from your parent company and its subsidiaries, select **Include child organizations in consolidated report**.
        
        The **Include child organizations in consolidated report** checkbox appears only when you turn on Organizational Boundaries: Two-Level Organizational Hierarchy. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).
        
        The **Include child organizations in consolidated report** checkbox is enabled only if you select a parent account.
    2. Verify and enter the report data sources, and click **Save & Next**.
        
        - Annual emissions inventory: If an account is selected, the annual emissions inventories for that account and the year are shown. If an account isn’t selected, the annual emissions inventories for the year are shown.
        - Disclosure reporting period: If an account is selected, the disclosure reporting periods for that account and the start and end dates are shown. If an account isn’t selected, the disclosure reporting periods for the start and end dates are shown.
    3. Select the sections based on the impact, risk, and opportunity assessments conducted in your organization, and click **Save & Next**.
        
        Only the impact risk opportunity and materiality topic records that are material are shown.
    4. To extract the data from Net Zero Cloud, select the report details, and click **Save & Next**.
    5. Submit your responses.
        
        Net Zero Cloud stores your responses in an Assessment record.
3. To open the disclosure document, in the In Progress section of the Disclosure and Compliance Hub page, click Launch External Document for the disclosure record.
4. Enter your responses in the document.
    
    To use a response from Information Library, search for the response in the Salesforce Disclosure and Compliance Hub Connector add-in. Add the response to the document.
    
    See [Search and Insert Reusable Content From Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&language=en_US&type=5#esg_third_task).
5. To view the generated report, open the disclosure record, and click the disclosure document URL.
    
    The disclosure document URL takes a few seconds to appear. If you don't see the document URL, refresh the page.

### Net Zero Cloud Objects Related to Disclosure Definition Version

A disclosure definition version links to an Omniscript and the global key associated with a document template. The document template contains questions from Net Zero Cloud objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license.</td></tr></tbody></table>

This table lists the objects that are available to the document template.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
                <col style="width:33.33333333333333%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20279e513"> Disclosure Definition Version</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20279e516">Supported Standard</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20279e519">Social and Governance Objects</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Disclosure Definition Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e513 ">CSRD V6 Microsoft 365 Word Hybrid Mode</td>

                  <td data-label="Supported Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e516 ">European Financial Reporting Advisory Group (EFRAG) questionnaire published in April
                    2024.</td>

                  <td data-label="Social and Governance Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e519 ">
                    <ul>
                      <li>Anti-Corruption Initiative Summary</li>

                      <li>Biodiversity Summary</li>

                      <li>Climate Change Emissions and Financial Summary</li>

                      <li>Climate Change Risk Opportunity Summary</li>

                      <li>Diversity Equity Inclusion Summary</li>

                      <li>Economic Performance Summary</li>

                      <li>Employee Demographic Summary</li>

                      <li>Employee Development Summary</li>

                      <li>Employment Benefit Summary</li>

                      <li>Employment Compensation Summary</li>

                      <li>Government Financial Assistance Summary</li>

                      <li>Organization Incident Summary</li>

                      <li>Organization Payment Practice Summary</li>

                      <li>Pollution Impact Risk Opportunity Summary</li>

                      <li>Scope 3 Procurement Summary</li>

                      <li>Social Contribution Summary</li>

                      <li>Sustainability Material Use Summary</li>

                      <li>Tax Disclosure Summary</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Disclosure Definition Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e513 ">CSRD V5 Microsoft 365 Word Hybrid Mode</td>

                  <td data-label="Supported Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e516 ">European Financial Reporting Advisory Group (EFRAG) questionnaire published in April
                    2024.</td>

                  <td data-label="Social and Governance Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e519 ">
                    <ul>
                      <li>Anti-Corruption Initiative Summary</li>

                      <li>Biodiversity Summary</li>

                      <li>Climate Change Emissions and Financial Summary</li>

                      <li>Climate Change Risk Opportunity Summary</li>

                      <li>Diversity Equity Inclusion Summary</li>

                      <li>Economic Performance Summary</li>

                      <li>Employee Demographic Summary</li>

                      <li>Employee Development Summary</li>

                      <li>Employment Benefit Summary</li>

                      <li>Employment Compensation Summary</li>

                      <li>Government Financial Assistance Summary</li>

                      <li>Organization Incident Summary</li>

                      <li>Organization Payment Practice Summary</li>

                      <li>Pollution Impact Risk Opportunity Summary</li>

                      <li>Social Contribution Summary</li>

                      <li>Sustainability Material Use Summary</li>

                      <li>Tax Disclosure Summary</li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Disclosure Definition Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e513 ">
                    <p>CSRD V3 Microsoft 365 Word Hybrid Mode, or CSRD V3 Google Docs Hybrid
                      Mode</p>
                    <p>Or</p>
                    <p style="margin-bottom:0;">CSRD V4 Microsoft 365 Word Hybrid Mode, or CSRD V4 Google Docs Hybrid Mode
                    </p>
                  </td>

                  <td data-label="Supported Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e516 ">European Financial Reporting Advisory Group (EFRAG) questionnaire published in April
                    2024.</td>

                  <td data-label="Social and Governance Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d20279e519 ">
                    <ul>
                      <li>Anti-Corruption Initiative Summary</li>

                      <li>Diversity Equity Inclusion Summary</li>

                      <li>Economic Performance Summary</li>

                      <li>Employee Demographic Summary</li>

                      <li>Employee Development Summary</li>

                      <li>Employment Benefit Summary</li>

                      <li>Employment Compensation Summary</li>

                      <li>Government Financial Assistance Summary</li>

                      <li>Organization Incident Summary</li>

                      <li>Social Contribution Summary</li>

                      <li>Tax Disclosure Summary</li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>