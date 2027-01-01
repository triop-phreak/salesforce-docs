---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d3bc05eb7aab7b08be347d59c1ba2f9234f182ffecfaf982015ad055c7435d1
title: Author Disclosures by Using Microsoft 365 Word
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_disclosure_authoring_by_using_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09fc0372a961767e4aab335bde646c51f316dd2b714207bfee0ab4c288a33f17
description: Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.
products:
  - Net Zero
release: "264"
---
# Author Disclosures by Using Microsoft 365 Word

Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license. To edit Word documents, you need a Microsoft 365 license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d12990e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e74 ">To use the Disclosure and Compliance Hub:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e74 ">Disclosure and Compliance Hub User</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e74 ">To generate disclosure reports using the Disclosure and Compliance Hub plugin
                for Microsoft 365:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e74 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

            </tr>
          </tbody>
        </table>

Before you author disclosures by using Microsoft 365 Word, to generate disclosure reports with the Salesforce Disclosure and Compliance Hub add-in for Microsoft 365 Word, [select Microsoft 365 Word for Get Disclosure and Compliance Hub Plugin](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).

## Set Up Your External Authentication

To access an external system from Salesforce, you must configure your authentication settings.

1. Go to your Salesforce profile and select **Switch to Salesforce Classic**.
2. From your profile, click **My Settings**.
3. In the Quick Find box, enter Authentication, and select **Authentication Settings for External Systems**.
4. Click **New**.
5. Select **Start Authentication Flow on Save**.
6. Save your changes.
    
    The external system prompts you to log in. After successful login, the external system grants you an OAuth token for accessing its data from this org.
7. Click Switch to Lightning Experience.

## Link Your Microsoft Azure and Salesforce Accounts

To use the Salesforce Disclosure and Compliance Hub to author disclosures in Word, link your Microsoft Azure account with your Salesforce account.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. Click **link your accounts**.
    
    ![Link Microsoft Azure account with Salesforce account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_dch_link_ms_azure_account_with_salesforce_account.png)

## Add Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Add-in in Microsoft 365 Word

Author disclosures using Microsoft 365 Word by adding the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in from Microsoft AppSource or from the Microsoft 365 admin center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note The add-in is recommended only for Office on the web.

### Get the Add-in from Microsoft AppSource

Search and add the add-in from Microsoft AppSource.

1. Log in to your Microsoft 365 account.
2. Go to the [Salesforce Disclosure and Compliance Hub Connector for Word](https://appsource.microsoft.com/en-us/product/office/WA200006556) page.
3. Click **Get it now**.
4. Enter your details, and click **Get it now**.
5. Click **Open in Word**.
    
    The add-in panel opens within the Microsoft 365 Word document.

### Get the Add-in from Microsoft 365 Admin Center

If your Salesforce admin deployed and assigned the add-in to users in the Microsoft 365 admin center.

1. Log in to your Microsoft 365 account.
2. Open a new Word document.
3. Click **File** | **Get Add-ins** | **More Add-ins**.
4. Click **Admin Managed**.
5. Select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word**, and click **Add**.
    
    The add-in panel opens within the Microsoft 365 Word document.

## Create a Disclosure to Use Microsoft 365 Word

To create a disclosure report by using Microsoft 365 Word, create a disclosure where the disclosure definition version authoring mode is Microsoft 365 Word.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d12990e462">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e462 "> To generate the draft disclosure response document via generative AI:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12990e462 ">Use Einstein to Generate Draft Response Document</td>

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
6. Select the disclosure definition and version where the authoring mode is Microsoft 365 Word.
    
    The disclosure definition version links to the global key that’s associated with the DOCX template.
7. Enter the disclosure details.
    
    For the disclosure definition version, select the version where the authoring mode is Microsoft 365 Word.
8. Take one of these actions.
    - To replicate responses from a previous year’s disclosures, select the disclosure from the Replicate Responses From list.
    - To automatically generate the first draft of responses for ESG disclosures in a Microsoft 365 Word document with Einstein generative AI, select **Generate Draft Response Document from Einstein**.
9. Save your changes.

## Author Disclosures in Microsoft 365 Word

Respond to disclosure questionnaires and manage responses in Microsoft 365 Word. As you enter information, your work is saved, so you can stop and resume as needed.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, to open the questionnaire, click **Launch External Document**.
4. Enter your responses in the Word document.
    
    If you want to use a response that’s in Information Library, search for it in the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. Insert the response into the document.
    
    When inserting content from Information Library into Word, text formatting such as left indent, right indent, and strikethrough isn't maintained.
5. To save your changes, close the document.

#### See Also

- [Integrate Microsoft 365 Azure with Salesforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&type=5&language=en_US)