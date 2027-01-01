---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f761c40acf3c6769f092ac69652bf56f682caecb06cccb51d69573ba4922d768
title: Author Disclosures by Using Google Docs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_author_disclosures_with_google_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 934cea91c5a0829b8c8ac59dac8019114bcadda6611eede7da9d44d66cea8f38
description: Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.
products:
  - Net Zero
release: "264"
---
# Author Disclosures by Using Google Docs

Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26293e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e74 ">To generate disclosure and compliance reports:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e74 ">Disclosure and Compliance Hub User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e74 "> To generate disclosure reports using the Salesforce Disclosure and Compliance
                Hub Connector add-on:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e74 ">Disclosure and Compliance Hub plugin for Google Docs</td>

            </tr>
          </tbody>
        </table>

## Prerequisites

Before you author disclosures by using Google Docs, complete these prerequisites.

1. To edit Google documents, you need a Google account.
2. To generate disclosure reports with the Salesforce Disclosure and Compliance Hub Connector add-on for Google Docs, [select Google Docs for Get Disclosure and Compliance Hub Plugin](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).
3. To access an external system from Salesforce, [configure your authentication settings](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
    
    The article is written for Microsoft 365 Word users, but the steps apply to Google Docs.
4. To use the Salesforce Disclosure and Compliance Hub Connector add-on to author disclosures in Google Docs, [link your Google Developer account with your Salesforce account](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&language=en_US).
    
    The article is written for Microsoft 365 Word users, but the steps apply to Google Docs.

## Add Salesforce Disclosure and Compliance Hub Connector Add-on in a Google Doc

Author disclosures by using Google Docs by adding the Salesforce Disclosure and Compliance Hub Connector add-on.

1. Log in to your Google account.
2. Open a new Google document. Click **Extensions** | **Add-ons** | **Get Add-ons**.
3. Select **Salesforce Disclosure and Compliance Hub Connector**, and click **Add**.
    
    The add-on panel opens within the Google document.

## Create a Disclosure in a Google Doc

To create a disclosure report by using Google Docs, create a disclosure where the disclosure definition version authoring mode is Google Doc.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d26293e241">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e241 "> To generate the draft disclosure response document via generative
                  AI:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26293e241 ">Use Einstein to Generate Draft Response Document</td>

              </tr>
            </tbody>
          </table>

Before you begin, be sure to turn on the Einstein generative AI features.

- To generate the draft disclosure response document with Einstein generative AI, turn on Einstein to Generate Draft Response Document.
- To generate responses by using the Information Library as the preferred content source for generative AI, turn on Draft Responses from Information Library Content.

See [Enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. Click **New**.
4. Enter the disclosure name, status, and the dates that the disclosure covers.
5. Select the disclosure category and type.
6. Select the disclosure definition and version where the authoring mode is Google Doc.
    
    The disclosure definition version links to the global key that’s associated with the Google Doc template.
7. Enter the disclosure details.
8. Take one of these actions.
    
    - To replicate responses from a previous year’s disclosures, select the disclosure from the Replicate Responses From list.
    - To automatically generate the first draft of responses for ESG disclosures in a Google Doc document with Einstein generative AI, select **Generate Draft Response Document from Einstein**.
9. Save your changes.

## Author Disclosures in Google Docs

Respond to disclosure questionnaires and manage responses in Google Docs. As you enter information, your work is saved, so you can stop and resume as needed.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, to open the questionnaire, click **Launch External Document**.
4. Enter your responses in the Google document.
    
    If you want to use a response that’s in Information Library, search for it in the Salesforce Disclosure and Compliance Hub add-in. Insert the response into the document.