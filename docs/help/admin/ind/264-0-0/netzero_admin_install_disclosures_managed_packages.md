---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7db3e7fe8ca0f9f80445993d1c5fe4feb792c2948aebd55f439a8a82c2508ff4
title: Install Net Zero Cloud Disclosures Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_install_disclosures_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_install_disclosures_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a6a40040de01913b2af33ab80dd2d4a1f84bd2e5356296f4a7cfc3a3c4057fd
description: Net Zero Cloud offers disclosure packages you can install to create disclosures. These packages provide specific versions of prebuilt disclosure report templates for CDP, Global Reporting Initiative (GRI), and Sustainability Accounting Standards Board (SASB).
products:
  - Net Zero
release: "264"
---
# Install Net Zero Cloud Disclosures Managed Packages

Net Zero Cloud offers disclosure packages you can install to create disclosures. These packages provide specific versions of prebuilt disclosure report templates for CDP, Global Reporting Initiative (GRI), and Sustainability Accounting Standards Board (SASB).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12824e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e77 ">To set up Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e77 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e77 ">To enable Omnistudio Runtime Settings and Omnistudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e77 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note To comply with the improved Corporate Sustainability Reporting Directive (CSRD) requirements for your environmental, social, and governance (ESG) reporting, use the [prebuilt CSRD report builder](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_manage_csrd_report_templates.htm&release=264.0.0&type=5 "Use the improved Corporate Sustainability Reporting Directive (CSRD) reporting template to make your environmental, social, and governance (ESG) reporting easier. The prebuilt CSRD report builder simplifies setup and reduces installation complexity.").

## Prerequisites for Installing the Net Zero Cloud Disclosures Package

Before you install the Net Zero Cloud disclosures package, complete these prerequisites.

1. To set up disclosures, confirm that you have the required licenses and permissions.
    
    See [Prerequisites For Setting Up Disclosures](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_prerequisites_for_setting_up_disclosures.htm&release=264.0.0&type=5 "To set up Disclosure and Compliance Hub, make sure that you have the required licenses and permissions.").
2. To streamline the assignment and management of permissions, [create and assign the disclosure and compliance permission set group to users](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_and_assign_disclosure_and_compliance_permission_set_group.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Bundle permission sets together based on user job functions. Users assigned the permission set group receive the combined permissions of all the permission sets in the group.").
3. To define how users access objects and data, [create a Disclosure and Compliance Hub profile](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_disclosure_and_compliance_hub_profiles.htm&release=264.0.0&type=5 "Define how users access objects and data, and which actions they can perform.").
4. To enable access to create and edit disclosures, [add and assign profiles to the Disclosure and Compliance Hub users](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_access_to_disclosure_and_compliance_hub.htm&release=264.0.0&type=5 "Add and assign profiles to Disclosure and Compliance Hub users.").
5. To extract data, answer questions, collaborate with other users, and generate disclosures, [enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&release=264.0.0&type=5 "Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.").
6. To create a guided interaction for the disclosure questionnaire, install and configure [Omnistudio managed package for Spring ʼ25 (254.3)](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&language=en_US).
7. To import and export disclosure questions, [configure Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&release=264.0.0&type=5 "Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.").
8. For faster Flexcard and Omniscript activation, [disable Managed Package Runtime in Omnistudio Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US).
9. To simplify development and build automation, [install and configure Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
10. To generate server-side documents, [add the Document Generation Setting](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_document_generation_setting_for_omnistudio_document_generation.htm&release=264.0.0&type=5 "You can set up the default mechanism for document generation on the server side. Server-side document generation is an asynchronous process that supports large volumes and batch generation.").
11. Confirm that you have the latest version of a supported browser.
    
    See [Supported Browsers and Devices for Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browsers_sfx.htm&language=en_US).
12. To author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub add-in with the ESRS package, [establish a secure connection between Salesforce and the add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. To establish a secure connection between Salesforce and the add-in, configure a Microsoft Azure app, authentication provider, and named credential.").
13. To author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub add-in with the ESRS package, [establish a secure connection between Salesforce and the add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_google_docs_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. To establish a secure connection between Salesforce and the add-in, configure a Google Developer client, authentication provider, and named credential.").
14. To create surveys and send them to participants with the ESRS package, [enable and configure surveys](https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&language=en_US).
15. To account for emissions for your extended organizational boundaries, enable the Manage Carbon Accounting for Extended Organizational Boundaries setting.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").
16. To account for social and governance data for your extended organizational boundaries, enable the Manage Social and Governance for Extended Organizational Boundaries setting.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").
17. To create and conduct materiality assessment with the ESRS package, enable the Manage Materiality Assessments setting.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").
18. To use the Calculate Materiality Assessment Topic Scores data processing engine job for scoring materiality assessment with the ESRS package, clone the job and set the job name in Setup Materiality Assessment: Set Data Processing Engine.
    
    See [Enable Net Zero Cloud Automation](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_automation.htm&release=264.0.0&type=5 "You can automate Net Zero Cloud tasks.").
19. If you aren’t using extended organizational boundaries to get responses from Net Zero Cloud, confirm that you have an annual emissions inventory for the selected year.
20. If you use Omnistudio Flexcard Designer to build custom UI components and run into issues, you require some troubleshooting.
    
    See [Flexcards Troubleshooting Considerations](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_troubleshooting_considerations_43153.htm&language=en_US).
21. To create custom metadata with the CDP package, turn on Manage list custom settings type in Schema Settings.
    
    See [Enable Custom Metadata Creation](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_install_disclosures_managed_packages.htm&release=264.0.0&type=5 "To customize and manage your data with the CDP package, enable Manage list custom settings type in Schema Settings.").

## Enable Custom Metadata Creation

To customize and manage your data with the CDP package, enable Manage list custom settings type in Schema Settings.

1. From Setup, in the Quick Find box, enter Schema Settings, and then select **Schema Settings**.
2. Turn on Manage list custom settings type.

## Install the Package

To generate a supported disclosure report for CDP, GRI, and SASB, install the corresponding Net Zero Cloud Disclosures package. This package is available only in English.

1. Log out of Net Zero Cloud.
2. To download a Net Zero Cloud disclosure package, go to these pages: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d12824e514-option">

              </th><th style="vertical-align:bottom;text-align:left;" id="d12824e514-desc">
            </th></tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d12824e514-option" id="d12824e525">
                <a href="https://sf-industries.my.salesforce-sites.com/nzcgridisclosure" target="_blank"><span>Net Zero Cloud</span> Disclosures for GRI Standards</a>
              </th>

              <td style="vertical-align:top;" headers="d12824e514-desc d12824e525">
                <p>Use this package to generate disclosures by using Omniscript forms.</p>
                <p>Disclosure: GRI 2: General Disclosures 2021 </p>
                <p><a href="https://www.globalreporting.org/pdf.ashx?id=12358" target="_blank">Guideline</a></p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d12824e514-option" id="d12824e551"><span>Net Zero Cloud</span> Disclosures for CSRD</th>

              <td style="vertical-align:top;" headers="d12824e514-desc d12824e551">Use the <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_admin_manage_csrd_report_templates.htm&amp;release=264.0.0&amp;type=5" title="Use the improved Corporate Sustainability Reporting Directive (CSRD) reporting template to make your environmental, social, and governance (ESG) reporting easier. The prebuilt CSRD report builder simplifies setup and reduces installation complexity.">CSRD - V5 report builder</a> (recommended). This version of the
                report builder includes one-click deployment and setup of the on-core CSRD template
                and quantitative metric support for ESRS E1, S1, and G1 sections.<p>Disclosure:
                  April 2024</p>
                <p>Use the <span>Net Zero Cloud</span> Disclosures for ESRS - Version 2, which is
                  a managed package to generate disclosures by using the Omniscript Form or Hybrid
                  Mode (Omniscript and Microsoft 365 Word).</p>
                <p>Disclosure: July 2023</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d12824e514-option" id="d12824e579">
                <a href="https://sf-industries.my.salesforce-sites.com/nzccdpdisclosure" target="_blank"><span>Net Zero Cloud</span> Disclosures for CDP</a>
              </th>

              <td style="vertical-align:top;" headers="d12824e514-desc d12824e579">
                <p>Use this package to generate disclosures by using Omniscript forms.</p>
                <p>Disclosure: CDP 2024</p>
                <p><a href="https://guidance.cdp.net/en/guidance?cid=46&amp;ctype=theme&amp;idtype=ThemeID&amp;incchild=1&amp;microsite=0&amp;otype=Guidance&amp;tags=TAG-646%2CTAG-605%2CTAG-599%2CTAG-600%2CTAG-13145%2CTAG-13135%2CTAG-13140" target="_blank">Guideline</a></p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d12824e514-option" id="d12824e605">
                <a href="https://sf-industries.my.salesforce-sites.com/nzcsasbdisclosure" target="_blank"><span>Net Zero Cloud</span> Disclosures for SASB</a>
              </th>

              <td style="vertical-align:top;" headers="d12824e514-desc d12824e605">
                <p>Use this package to generate disclosures by using Omniscript forms.</p>
                <p>Disclosure: 2023</p>
                <p><span>Net Zero Cloud</span> supports these sectors for SASB:</p>
                <p>- Consumer Goods</p>
                <p>- Financials</p>
                <p>- Services</p>
                <p>- Technology &amp; Communications</p>
                <p><a href="https://sasb.ifrs.org/standards/download/" target="_blank">Guideline</a></p>
              </td>

            </tr>
          </tbody></table>
3. Log in to the Salesforce org where you want to install the package.
4. Click **Install for All Users**, and then click **Install**.
5. For the CDP package, to send or receive data from third-party websites, approve third-party access.
6. Extract the Omnistudio static resources from your package.
    1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
    2. Select the static resource for your package, and then click **View File**.
    3. Extract the downloaded file.
7. Deploy the Omnistudio static resources from Salesforce CLI.
    1. Open a terminal window.
    2. Create a Salesforce DX project named {PACKAGE\_NAME}work.
        
        For example, cdpwork, and a package named dchapp.
        
        ```
        sf project generate -n cdpwork -p dchapp -x
        ```
    3. Go to the Salesforce DX project folder.
        
        ```
        cd {PACKAGE_NAME}work
        ```
    4. Log in to your source org.
        
        ```
        sf org login web -r {org URL}
        ```
    5. In the `{SFDX-workdir}/{PACKAGE_NAME}work/dchapp/main/default/` default project folder, add the omniDataTransforms, omniIntegrationProcedures, omniScripts, and omniUiCard folders from the static resources folder.
    6. In the `{SFDX-workdir}/{PACKAGE_NAME}work/manifest/` project folder, replace the package.xml file with the file from the downloaded static resources folder.
    7. Specify the default org user who deploys the static resources.
        
        ```
        sf config set target-org {OrgUserName} -g
        ```
    8. Deploy the static resources.
        
        ```
        sf project deploy start -x {SFDX-workdir}/{PACKAGE_NAME}work/manifest/package.xml
        ```
8. For the SASB package, deploy the action-flows static resource.
    
    The action-flows static resource is used to add the Generate Document button to quick actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)
    
    Note Only the user who created the disclosure records can generate the document.
    
    1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
    2. Select **SASBActionFlows**, click **View File**, and extract the contents of the downloaded file.
    3. Open a command terminal.
    4. Go to the Salesforce DX project folder.
        
        ```
        cd {PACKAGE_NAME}work
        ```
    5. Log in to your source org.
        
        ```
        sf org login web -r {org URL}
        ```
    6. In the `{SFDX-workdir}/{PACKAGE_NAME}work/dchapp/main/default/` folder, add the flows and quickActions folders from the static resources folder.
    7. In the `{SFDX-workdir}/{PACKAGE_NAME}work/manifest/` project folder, replace the package.xml file with the file from the static resources folder.
    8. Specify the default org user who deploys the static resources.
        
        ```
        sf config set target-org {OrgUserName} -g
        ```
    9. Deploy the static resources.
        
        ```
        sf project deploy start -x {SFDX-workdir}/{PACKAGE_NAME}work/manifest/package.xml
        ```
9. Deactivate and reactivate the Omniscript.
    1. From the App Launcher, find and select **Omnistudio Designer**.
    2. If any of these Omniscripts are active, deactivate and reactivate them:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col>
                    <col>
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12824e1003">Package</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12824e1006">Omniscripts</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1003 ">GRI</td>

                      <td data-label="Omniscripts" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1006 ">GRI2023 (Version 1)</td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1003 ">CDP</td>

                      <td data-label="Omniscripts" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1006 ">
                        <p>CDP2024_ClimateChangePart1 (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart2 (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart3 (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart4A (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart4B (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart4C (Version
                          1)</p>
                        <p>CDP2024_ClimateChangePart5 (Version
                          1)</p>
                        <p style="margin-bottom:0;">CDP2024_ClimateChangePart6 (Version 1)</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1003 ">SASB</td>

                      <td data-label="Omniscripts" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1006 ">
                        <p>Consumer Goods Sector (Version 1)</p>
                        <p>Financials Sector (Version 1)</p>
                        <p>Services Sector (Version 1)</p>
                        <p style="margin-bottom:0;">Technology and Communications Sector (Version 1)</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1003 ">ESRS</td>

                      <td data-label="Omniscripts" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1006 ">
                        <p>ESRS2023 (Version 1)</p>
                        <p>ESRS Report on Microsoft 365 (Version 1)
                        </p>
                        <p style="margin-bottom:0;">Reactivating
                          ESRS Omniscripts is required only if you previously
                          installed the <span>Net Zero Cloud</span> Disclosures for ESRS package.</p>
                      </td>

                    </tr>

                  </tbody>
                </table>
10. Verify the Omnistudio Data Mappers.
    1. From the App Launcher, find and select **Omnistudio Data Mappers**.
    2. Verify that these Data Mappers are active.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col>
                    <col>
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12824e1122">Package</th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12824e1125">Data Mappers</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1122 ">GRI</td>

                      <td data-label="Data Mappers" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1125 ">
                        <p style="margin-bottom:0;">All Data Mappers with names starting with GRI</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1122 ">CDP</td>

                      <td data-label="Data Mappers" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1125 ">
                        <p>GetStartDateEndDate</p>
                        <p style="margin-bottom:0;">All Data Mappers with names starting with CDP</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1122 ">SASB</td>

                      <td data-label="Data Mappers" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1125 ">
                        <p>GetStartDateEndDate</p>
                        <p>AssessmentIdFromDisclosureId</p>
                        <p>All Data Mappers with names starting with CG</p>
                        <p>All Data Mappers with names starting with FN</p>
                        <p>All Data Mappers with names starting with SV</p>
                        <p style="margin-bottom:0;">All Data Mappers with names starting with TC</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1122 ">ESRS</td>

                      <td data-label="Data Mappers" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1125 ">
                        <p>All Data Mappers with names starting with ESRS</p>
                        <p>All Data Mappers
                          with names starting with
                          MSESRS</p>
                        <p style="margin-bottom:0;">Veryfying
                          that these datamappers are active is required only if
                          you previously installed the <span>Net Zero Cloud</span> Disclosures for ESRS
                          package.</p>
                      </td>

                    </tr>

                  </tbody>
                </table>
11. Deploy the package static resources.
    1. From the object management settings for omni processes, go to Page Layouts.
    2. Next to the page layout that you want to update, click ![Actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/net_zero_admin/images/nzc_action_menu_icon.png), and select **Edit**.
    3. Click **Related Lists**, drag **Files** from the palette to the Related Lists section, and save your changes.
    4. Click your profile image and select **Switch to Salesforce Classic**.
    5. Click ![All tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/net_zero_admin/images/nzc_all_tabs_icon.png), and select **Omni Processes**.
    6. Search for and select {PACKAGE\_NAME}{YEAR}.
        
        For example, GRI2023 or CDP2024\_ClimateChangePart6.
    7. In Files, click **Upload Files**, and open the DOCX file in the {PACKAGE\_NAME}DocumentTemplateStaticResource folder.
        
        For example, open the DOCX file in the `CDPDocumentTemplateStaticResource/CDPDocumentTemplates` folder.
        
        For the SASB package, search for Financials Sector, Technology and Communications Sector, Services Sector, and Consumer Goods Sector, and upload their respective DOCX files.
    8. Click **Close**, and then click **Switch to Lightning Experience**.
12. If you previously installed the Net Zero Cloud Disclosures for ESRS managed package, import the document template.
    1. From the App Launcher, find and select **Document Template Designer**.
    2. Click **Import**.
    3. Browse for and select the JSON file from the `{SFDX-workdir}/esrswork/dchapp/main/default/omniDocumentTemplates` folder.
    4. Click **Done**.
    5. Select and activate the document template.
13. For the CDP and GRI packages, [deactivate the Update Disclosure Status flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&language=en_US).

#### See Also

- [Find Object Management Settings in Lightning Experience](https://help.salesforce.com/articleView?id=platform.extend_click_find_objectmgmt_lex.htm&type=5&language=en_US)
- [Create GRI Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_gri_standards_report.htm&language=en_US)
- [Create SASB Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_sasb_report.htm&language=en_US)
- [Create ESRS Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_esrs_report.htm&language=en_US)
- [Create CDP Disclosures Report with the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_cdp_report.htm&language=en_US)

## Activate Lightning Record Page for the ESRS Materiality Assessment Report

If you installed the Net Zero Cloud Disclosures for ESRS managed package, use the Lightning Record Page to streamline access and enhance user interaction with the ESRS materiality assessment report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12824e1449">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1449 ">To create and save Lightning pages in the Lightning App
                Builder:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1449 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Open the Materiality Assessment Record page.
3. Click **Activation**.
4. Set the Lightning page as the org's default page.
    
    After you activate the Lightning page as the org default, the page is selected as the Lightning Experience override for the View action in the Override Properties panel.
5. Select the desktop and phone form factor.
6. Save your changes.

## Activate Lightning Record Page for the CDP Disclosure Report

Use the Lightning Record Page to streamline access and enhance user interaction when users access the CDP disclosure report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12824e1547">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1547 ">To create and save Lightning pages in the Lightning App
                Builder:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12824e1547 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Open the Disclosure Record Page where the namespace prefix is NZCDCHCDP.
3. Click **Activation**.
4. Set the Lightning page as the org's default page.
    
    After you activate the Lightning page as the org default, the page is selected as the Lightning Experience override for the View action in the Override Properties panel.
5. Select the desktop and phone form factor.
6. Save your changes.

## Assign Compact Layout to Show CDP Submission Status

When you configure a compact layout to show the CDP submission status, you can view submission progress and status updates.

1. From the object management settings for disclosures, go to Compact Layouts.
2. Click **Compact Layout Assignment** and then click **Edit Assignment**.
3. Select **Disclosure CDP Status Layout**.
4. Save your changes.

## Add a Button to Generate a Disclosures Document

Generate a report based on the disclosure responses in a click by adding the Generate Document or the Generate Document (V2) button.

The disclosure document is generated automatically for specific packages. For other packages, you must use the Generate Document or Generate Document (V2) button, which is provided with the respective installer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note When multiple packages are installed, including the Net Zero Cloud Disclosures for ESRS package, use the Generate Document button provided with the ESRS installer to generate the disclosures document.

   
| Package | Mode | Action | Output Format |
| --- | --- | --- | --- |
| Net Zero Disclosures for CDP (Version 3) | Hybrid mode (Omniscript and Microsoft 365 Word) | Automatically generated | .docx |
| Net Zero Disclosures for CDP (Version 2) | Omniscript mode | Use Generate Document (V2) button | .docx, PDF |
| Net Zero Disclosures for GRI (Version 2) | Omniscript mode | Use Generate Document (V2) button | .docx, PDF |
| Net Zero Disclosures for SASB | Omniscript mode | Use Generate Document button in SASB installer | .docx, PDF |
| Net Zero Disclosures for ESRS | Omniscript mode | Use Generate Document button in ESRS installer | .docx |
| Net Zero Disclosures for ESRS | Hybrid mode (Omniscript and Microsoft 365 Word) | Automatically generated | .docx |

1. From the object management settings for disclosures, go to Page Layouts.
2. Select **Disclosure Layout**.
3. Click **Mobile & Lightning Actions**, and drag **Generate Document** or **Generate Document (V2)** from the palette to the Salesforce Mobile and Lightning Experience Actions section.
4. Save your changes.