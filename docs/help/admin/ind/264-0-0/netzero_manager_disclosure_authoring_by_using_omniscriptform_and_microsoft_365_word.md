---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b18d9e2f429ce3f0cde4fe7fda46f53c04d5c90cc9c1447baa5e0b4c9e40df5a
title: Author Disclosures by Using Omniscript Forms and Microsoft 365 Word
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_disclosure_authoring_by_using_omniscriptform_and_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_omniscriptform_and_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36da6c23c096ffd1152f9658f500a4fc3cd2b8da259f105e504a255efde707bb
description: Author disclosure reports that use Omniscript and Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access the data in Salesforce when you author a disclosure.
products:
  - Net Zero
release: "264"
---
# Author Disclosures by Using Omniscript Forms and Microsoft 365 Word

Author disclosure reports that use Omniscript and Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access the data in Salesforce when you author a disclosure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license. To edit Word documents, you need a Microsoft 365 license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26940e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26940e76 ">To generate disclosure and compliance reports:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26940e76 ">Disclosure and Compliance Hub User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26940e76 ">To generate disclosure reports using the Disclosure and Compliance Hub plugin for
                Microsoft 365:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26940e76 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

            </tr>
          </tbody>
        </table>

## Prerequisites

Before you author disclosures by using Omniscript Forms and Microsoft 365 Word, complete these prerequisites.

1. To access an external system from Salesforce, [configure your authentication settings](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
2. To use the Salesforce Disclosure and Compliance Hub to author disclosures in Word, [link your Microsoft Azure account with your Salesforce account.](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.")
3. To author disclosures by using Microsoft 365 Word, [add the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
4. To generate disclosure reports with the Salesforce Disclosure and Compliance Hub add-in for Microsoft 365 Word, [select Microsoft 365 Word for Get Disclosure and Compliance Hub Plugin](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).

## Create a Disclosure by Using in Hybrid Mode

Use the hybrid mode (Omniscript forms and Microsoft 365 Word) to create the disclosures that your company shares.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. Click **New**.
4. Enter the disclosure name, status, and the dates that the disclosure covers.
5. Select the disclosure category and type.
6. Select the disclosure definition and version where the authoring mode is Omniscript and Microsoft 365 Word.
    
    The disclosure definition version links to the Omniscript and the global key that’s associated with the DOCX template.
7. Save your changes.

Salesforce shows the questionnaire. You can add your responses to the questions and save your responses. Salesforce then generates an assessment record to store those responses. To generate the document, see [Generate a Disclosure Document](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_omniscript_forms.htm&release=264.0.0&type=5 "Author disclosure reports and add clauses by using Omniscript forms and Discovery Framework.").