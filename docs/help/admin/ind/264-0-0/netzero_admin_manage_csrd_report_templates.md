---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da54c24284639bf7618b5bda9d0b107bf6b3c432140c3129f7c68694ed973a82
title: Manage CSRD Report Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_manage_csrd_report_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_manage_csrd_report_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd56c12e725cb4ba6506b99e2b3e23d37991d3e1092e278ae58dd00fadbf025d
description: Use the improved Corporate Sustainability Reporting Directive (CSRD) reporting template to make your environmental, social, and governance (ESG) reporting easier. The prebuilt CSRD report builder simplifies setup and reduces installation complexity.
products:
  - Net Zero
release: "264"
---
# Manage CSRD Report Templates

Use the improved Corporate Sustainability Reporting Directive (CSRD) reporting template to make your environmental, social, and governance (ESG) reporting easier. The prebuilt CSRD report builder simplifies setup and reduces installation complexity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23702e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e72 ">To set up Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e72 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e72 ">To enable Omnistudio Runtime Settings and Omnistudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e72 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

The CSRD report builder version 5 includes the [European Financial Reporting Advisory Group (EFRAG) questionnaire published in April 2024](https://xbrl.efrag.org/e-esrs/esrs-set1-2023.html#d1e134-3-1).

## Prepare to Set Up CSRD Report Templates

1. To set up disclosures, confirm that you have the required licenses and permissions.
    
    See [Prerequisites for Setting Up Disclosures](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_prerequisites_for_setting_up_disclosures.htm&release=264.0.0&type=5 "To set up Disclosure and Compliance Hub, make sure that you have the required licenses and permissions.").
2. To author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub add-in, [establish a secure connection between Salesforce and the add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. To establish a secure connection between Salesforce and the add-in, configure a Microsoft Azure app, authentication provider, and named credential.").
3. To author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub add-in, [establish a secure connection between Salesforce and the add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_google_docs_with_salesforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. To establish a secure connection between Salesforce and the add-in, configure a Google Developer client, authentication provider, and named credential.").
4. To capture and audit your carbon footprint data, turn on Net Zero Cloud.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5 "Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.").
5. To streamline the assignment and management of permissions, [create and assign the disclosure and compliance permission set group to users](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_and_assign_disclosure_and_compliance_permission_set_group.htm&release=264.0.0&type=5 "A permission set group streamlines permissions assignment and management. Bundle permission sets together based on user job functions. Users assigned the permission set group receive the combined permissions of all the permission sets in the group.").
6. To define how users access objects and data, [create a Disclosure and Compliance Hub profile](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_create_disclosure_and_compliance_hub_profiles.htm&release=264.0.0&type=5 "Define how users access objects and data, and which actions they can perform.").
7. To enable access to create and edit disclosures, [add and assign profiles to the Disclosure and Compliance Hub users](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_access_to_disclosure_and_compliance_hub.htm&release=264.0.0&type=5 "Add and assign profiles to Disclosure and Compliance Hub users.").
8. To create DOCX and Microsoft 365 Word templates, [turn on Design Document Templates in Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&language=en_US).
9. To create ESG reports by using predefined report templates, turn on Manage Disclosure and Compliance Hub, ​​Manage ESG Reports, and then Manage CSRD Reports.
    
    See [Enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&release=264.0.0&type=5 "Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.").
10. To generate a CSRD report that consolidates environmental, social, and governance metrics from your parent company and its subsidiaries, [set up your company organizational structure](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_company_organizational_structure.htm&language=en_US). Currently, Net Zero Cloud doesn't support associations beyond two levels of hierarchy.

## Add Picklist Values to Net Zero Cloud Fields

Ensure that the picklist values are available in the Net Zero Cloud object fields. If the picklist values aren't available, add the missing values manually.

For more information, see Add or Edit Picklist Values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23702e309">Object</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23702e312">Field</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23702e315">Picklist Values</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e309 ">Employee Demographic Summary</td>

              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Employment Type</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Non-Employee or Self-Employed</li>

                  <li>Provided By Undertakings</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23702e309 ">Employment Benefit Summary</td>

              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Benefit Type</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Bargaining Agreement</li>

                  <li>Workers Representative</li>

                  <li>No Social Protection</li>

                  <li>Health and Safety Management System</li>

                  <li>Family Related Leave (Parental, Maternity, Paternity, Care)</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Gender</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Male</li>

                  <li>Female</li>

                  <li>Non-Binary</li>

                  <li>Not Disclosed</li>

                  <li>Other</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23702e309 ">Employee Development Summary</td>

              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Program Category</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">Skill Development-Related Activities</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Level</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Senior Management</li>

                  <li>Middle Management</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Business Function</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Technical</li>

                  <li>Administrative</li>

                  <li>Production</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Employee Type</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Non-Employee or Self-Employed</li>

                  <li>Provided By Undertakings</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23702e309 ">Organization Incident Summary</td>

              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Incident Type </td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Accident</li>

                  <li>Complaint</li>

                  <li>Fatality</li>

                  <li>Human Rights Violation</li>

                  <li>Incident</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Incident Subtype</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Own Workforce</li>

                  <li>Other Workers</li>

                  <li>Filed to National Contact Points</li>

                  <li>Non Respect of UN Guiding Principles and OECD Guidelines for Multinational
                    Enterprises</li>

                  <li>Own Workers</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Category</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Violation of Human Rights</li>

                  <li>Violation of Anti-Corruption and Anti-Bribery Laws</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Corrective Action Type</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">Conviction</td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e309 ">Social Contribution Summary</td>

              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e312 ">Subtype</td>

              <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e315 ">
                <ul>
                  <li>Internal</li>

                  <li>External</li>

                  <li>Membership of Lobbying Associations</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Deploy CSRD Template

To use report builder to create disclosure reports, enable the required disclosure and compliance hub features and deploy the CSRD template.

1. If your org has previous versions of Discovery Framework Data Mappers, rename them.
    1. From the App Launcher, find and select Data Mappers.
    2. If these Data Mappers are active, open them in Data Mapper Designer.
        
        - MSESRSMainDataraptor
        - MSESRSMainTransform
    3. Click **Settings**.
    4. Rename the data mapper.
    5. Save your changes.
2. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure Report Builder Settings**.
3. To enable the report builder features for CSRD, turn on **Enable Features for CSRD**.
    
    This step enables these features:
    
    - Disclosure and Compliance Hub
    - Discovery Framework
    - Net Zero Cloud carbon accounting
    - Omnistudio
    - Environmental, social, and governance reporting
    - Disclosure and compliance hub plugin
    - CSRD reporting
4. To deploy a CSRD template, click **Deploy**.
5. On the Discovery Framework Sample Templates page, for the Net Zero Cloud CSRD Report sample template, click **Deploy**.

The CSRD template is deployed, which includes Omniscripts, assessment questions, assessment question sets, data mappers, and Integration Procedures.

## Activate Components Required to Create CSRD Disclosures Report

Get ready to create your CSRD reports by activating the components required to use the CSRD report templates.

1. Activate all Integration Procedures deployed as part of the Net Zero Cloud CSRD Report template.
    1. From the App Launcher, find and select **Integration Procedures**.
    2. Activate the latest versions of these Integration Procedures.
        
        - getDefaultAEIRecords
        - getDefaultDRPRecord
        - MSESRSIntegrationProcedure
        - MSESRSPrefillingAssessmentResponses
2. Deactivate and reactivate the Omniscript.
    1. From the App Launcher, find and select **OmniScripts**.
    2. If the CSRD Report V6 is active, deactivate and reactivate the Omniscript; otherwise, activate the CSRD Report V6 Omniscript.
3. If the Predefined Disclosure Definition Version field for CSRD isn't visible, manually add it to the page layout.
    1. From the object management settings for disclosures, go to Page Layouts.
    2. Select **Disclosure Layout**.
    3. Click **Fields**, and drag Predefined Disclosure Definition Version from the palette to the Version section.
    4. Save your changes.
4. Verify the latest document template.
    1. From the App Launcher, find and select **Design Document Templates**.
    2. Verify that the CSRDv6StandardTemplate is available.
        
        For an existing org, if the latest document template isn't available, disable and re-enable the Manage CSRD Reports setting.
        
        See [Enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&release=264.0.0&type=5 "Extract data, answer questions, collaborate with other users, and generate disclosures with Disclosure and Compliance Hub.").
5. When the process is completed, log out and log in to the page.

## Upload Materiality Assessment Topics by Using CSV Files

Use a CSV template file to upload materiality topics for Corporate Sustainability Reporting Directive (CSRD) impact, and risk and opportunity assessment reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23702e917">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e917 ">To enter and modify data:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23702e917 ">
                <p><span>Net Zero Cloud</span> Manager</p>
                <p>OR</p>
                <p style="margin-bottom:0;"><span>Net Zero Cloud</span>
                  Admin</p>
              </td>

            </tr>
          </tbody>
        </table>

Configure permission sets and flows to let users upload Net Zero Cloud data.

See [Set Up Net Zero Cloud Data Upload](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_net_zero_cloud_data_upload.htm&language=en_US).

1. Download the [sample materiality topics](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/MaterialityTopics.csv) CSV file.
    
    For best performance, Salesforce recommends limiting data uploads to 10,000 records per batch.
2. Upload the CSV file.
    1. From the App Launcher, find and select **Received Documents**.
    2. Click **New**.
    3. Enter a name for the document, set the status to Draft, and save your changes.
    4. On the Related tab, click **Upload Files**, and select the CSV file.
    5. For the Target Object API Name, enter MaterialityTopic.
    6. Save your changes.
        
        If your admin has created and activated a flow for loading data from CSV files, run the flow for Net Zero Cloud to extract the data and store it as Net Zero Cloud object records.
        
        See [Automate Net Zero Cloud Data Uploads](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_net_zero_cloud_data_uploads.htm&language=en_US).

When you upload the CSV files, the files are validated based on predefined rules set up by the admin. The file isn’t processed further if errors are found during validation. If a file fails with errors, you can view the number of records processed and the error details. Failed records are associated with the Received Document record along with the reason for failure. After resolving the errors, you can upload the document again.

#### See Also

- [Create CSRD Disclosures Report by Using the Net Zero Cloud Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_csrd_disclosure_report.htm&language=en_US)