---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaddbc1b13c0c20d85a092b5d237cebe21a962315e9e0830951711af23c8499e
title: Author Disclosures by Using Omniscript Forms and Google Docs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_author_disclosures_using_omniscript_forms_google_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_using_omniscript_forms_google_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8aa83dad46865907d1b179721797ecbc0f804f7bd85b97090dd1ac844fec81f
description: Author disclosure reports that use Omniscript and Google Docs by using the Salesforce Disclosure and Compliance Hub add-in. You can access the data in Salesforce when you author a disclosure.
products:
  - Net Zero
release: "264"
---
# Author Disclosures by Using Omniscript Forms and Google Docs

Author disclosure reports that use Omniscript and Google Docs by using the Salesforce Disclosure and Compliance Hub add-in. You can access the data in Salesforce when you author a disclosure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d45489e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45489e74 ">To generate disclosure and compliance reports:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45489e74 ">Disclosure and Compliance Hub User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45489e74 "> To generate disclosure reports by using the Salesforce Disclosure and
                Compliance Hub Connector add-on for Google Docs:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45489e74 ">Disclosure and Compliance Hub plugin for Google Docs</td>

            </tr>
          </tbody>
        </table>

## Prerequisites

Before you author disclosures by using Omniscript Forms and Google Docs, complete these prerequisites.

1. To edit Google documents, you need a Google account.
2. To generate disclosure reports with the Disclosure and Compliance Hub Connector for Google Docs, [select Google Docs for Get Disclosure and Compliance Hub Plugin](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).
3. To access an external system from Salesforce, [configure your authentication settings](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
    
    The article is written for Microsoft 365 Word users, but the steps apply to Google Docs.
4. To use the Salesforce Disclosure and Compliance Hub to author disclosures in Google Docs, [link your Google account with your Salesforce account](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&language=en_US).
    
    The article is written for Microsoft 365 Word users, but the steps apply to Google Docs.
5. To author disclosures by using Google Docs, [add the Salesforce Disclosure and Compliance Hub add-in in the Google document](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosures by using Google Docs by adding the Salesforce Disclosure and Compliance Hub Connector add-on.").

## Create a Disclosure to Use Hybrid Mode

To create the disclosures that your company shares, use the hybrid mode (Omniscript forms and Google Docs).

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. Click **New**.
4. Enter the disclosure name, status, and the dates that the disclosure covers.
5. Select the disclosure category and type.
6. Select the disclosure definition and version where the authoring mode is Omniscript and Google Doc.
    
    The disclosure definition version links to the Omniscript and the global key that’s associated with the Google Doc template.
7. Save your changes.

Salesforce shows the disclosure questionnaire. After you add and save your responses, Salesforce generates an assessment record to store the responses. To generate the document, see [Generate a Disclosure Document](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_omniscript_forms.htm&language=en_US&type=5#netzero_manager_generate_disclosures).