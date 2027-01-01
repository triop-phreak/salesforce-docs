---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37307a9d2a442d079357f9fe72fbf1b48c019d2679f14600fd84e73c281ec7e1
title: Set Up Disclosure Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_set_up_disclosure_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba0543ffd3de23e2c8fe620db1958cacfac2303b8a691309ecdf10f1cab8998d
description: Use metadata to bind the common components, such as the disclosure type, description, description version, and the Omniscript, or Microsoft 365 Word, or Google Doc documents.
products:
  - Net Zero
release: "264"
---
# Set Up Disclosure Metadata

Use metadata to bind the common components, such as the disclosure type, description, description version, and the Omniscript, or Microsoft 365 Word, or Google Doc documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

## Categorize Your Disclosure Clauses

Categorize your disclosure and compliance reports, which are based on standardized disclosure templates, in a response document by using a clause category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6543e99">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e99 ">To configure clause categories:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e99 ">Allows clause designers to create and manage clauses</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note If you are using Information Library, the usage type default is EnvSocGvnc. If you want to create additional usage types and categories, follow the steps below.

1. From Setup, in the Quick Find box, enter Clause Management, and then select **Clause Category Configuration**.
2. Click **New Clause Category Configuration**.
3. Enter a category name.
4. For usage type, select **Disclosure Category**.
5. Save your changes.

## Create a Disclosure Type

Create disclosure types to relate a disclosure to a category in the Information Library category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6543e203">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e203 ">To create a disclosure type:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e203 ">Disclosure and Compliance Hub User</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note If you are using Information Library, the category default is Disclosure Category. If you want to create additional usage types and categories, follow the steps below.

1. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure Type**.
2. Click **New Disclosure Type**.
3. Enter the disclosure type name and select a category.
4. If needed, select a disclosure body logo and enter a disclosure body URL.
5. Save your changes.

## Create a Disclosure Definition

Enter information that defines a disclosure type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6543e305">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e305 ">To create a disclosure definition:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e305 ">Disclosure and Compliance Hub User</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure Definition**.
2. Click **New Disclosure Definition**.
3. Enter the disclosure definition name, select the disclosure type, and enter the description.
4. Save your changes.

## Add Disclosure Definition Version Information

The version information identifies the active disclosure definition and relates the version to an authoring mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6543e397">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e397 ">To create a disclosure definition version:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e397 ">Disclosure and Compliance Hub User</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Disclosure and Compliance Hub, and then select **Disclosure Definition Version**.
2. Click **New Disclosure Definition Version**.
3. Enter the disclosure definition version name.
4. Enter a version for the disclosure definition.
5. Select a disclosure definition.
6. To set the disclosure definition version as an active version, select **Active**.
7. If the disclosure definition version is the current version, select **Current Version**.
    
    You can have only one current version of a disclosure definition.
8. Select the authoring mode to open the disclosure in, and then enter the required values. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <tbody><tr class="">
                <th style="vertical-align:top;" headers="d6543e485-option" id="d6543e489">Microsoft 365 Word</th>

                <td style="vertical-align:top;" headers="d6543e485-desc d6543e489">Enter the global key associated with the DOCX template. To get the global key,
                  query the document template that you created. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&amp;release=264.0.0&amp;type=5" title="Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.">Define Disclosure Document
                    Generation</a>.</td>

              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d6543e485-option" id="d6543e505">Omniscript Form</th>

                <td style="vertical-align:top;" headers="d6543e485-desc d6543e505">Enter the Omniscript configuration API name that relates to the Omniscript form
                  that you created for the assessment questions. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&amp;release=264.0.0&amp;type=5" title="Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.">Manage Disclosure Questionnaire Information in Discovery Framework</a>.</td>

              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d6543e485-option" id="d6543e521">Omniscript and Microsoft 365 Word</th>

                <td style="vertical-align:top;" headers="d6543e485-desc d6543e521">Enter the document template global key related to the DOCX template and the
                  Omniscript configuration API name that relates to the Omniscript form that you created
                  for the assessment questions.<p>To get the global key, query the document template
                    that you created. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&amp;release=264.0.0&amp;type=5" title="Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.">Define Disclosure Document Generation</a>. </p>
                  <p>To get the Omniscript
                    configuration API name, see <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&amp;release=264.0.0&amp;type=5" title="Use Discovery Framework to import and export disclosure questions. Then generate documents based on the questions and the document template as part of an Omniscript guided interaction flow.">Manage Disclosure Questionnaire Information in Discovery Framework</a>.</p>
                </td>

              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d6543e485-option" id="d6543e547">Google Docs</th>
                <td style="vertical-align:top;" headers="d6543e485-desc d6543e547">Enter the global key associated with the Google Doc template. To get the global key, query the document template that you created. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&amp;language=en_US&amp;type=5#netzero_setup_configure_disclosure_generation" target="_blank">Define Disclosure Document Generation</a>.<p>When creating disclosure report templates with Google Docs, you can’t configure data mappers to transform data.</p>
                </td>
              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d6543e485-option" id="d6543e559">Omniscript and Google Docs</th>
                <td style="vertical-align:top;" headers="d6543e485-desc d6543e559">Enter the document template global key related to the Google Doc template and the Omniscript configuration API name that relates to the Omniscript form that you created for the assessment questions.<p dir="ltr">To get the global key, query the document template that you created. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&amp;language=en_US&amp;type=5#netzero_setup_configure_disclosure_generation" target="_blank">Define Disclosure Document Generation</a>.</p>
                  <p>To get the Omniscript configuration API name, see <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_manage_disclosure_questionnaire_information_using_discovery_framework.htm&amp;language=en_US&amp;type=5" target="_blank">Manage Disclosure Questionnaire Information in Discovery Framework</a>.</p>
                </td>
              </tr>
            </tbody></table>
9. Save your changes.