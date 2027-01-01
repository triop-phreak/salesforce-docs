---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a24e8e782f3fac9e74bb6c831fed2645d2dd439e61068b39e69411a205047f5
title: Configure the Verify Patient Eligibility and Benefits Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_ebv_prior_auth_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ebv_prior_auth_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d27dabc87ac2e38d32f7f34b5144e551b95b240a0174f7bffe8cfc8372550c00
description: To support the Verify Patient Eligibility and Benefits flow, create an Experience Cloud site for prior authorization necessity verification via Infinitus, and then deploy a MuleSoft app and configure a named credential.
products:
  - Health
release: "264"
---
# Configure the Verify Patient Eligibility and Benefits Flow

To support the Verify Patient Eligibility and Benefits flow, create an Experience Cloud site for prior authorization necessity verification via Infinitus, and then deploy a MuleSoft app and configure a named credential.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29803e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the site</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">To create, edit, or delete external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">Manage Named Credentials or Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">To edit or activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">To manage MuleSoft Direct assets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29803e68 ">MuleSoft Administrator</td>

          </tr>
        </tbody>
      </table>

## Create Apex Classes

1. Download the Apex Class files.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    Ask your account team for the downloadable file that contains the Apex Class data.
2. From Setup, enter Apex Classes in the Quick Find box, then select Apex Classes.
3. Create the EBVCallbackService class.
    1. Click New.
    2. Copy and paste the apex code in the file downloaded in step one for EBVCallbackService.
    3. Save the class.
4. Create the PACallbackHandler class.
    1. Click New.
    2. Copy and paste the apex code in the file downloaded in step one for PACallbackHandler.
    3. Save the class.

## Create an Experience Cloud Site

1. From Setup, enter All Sites in the Quick Find box, then select All Sites.
2. Click New.
3. Select the Build Your Own (LWR) template, then click Get Started.
4. Enter a name (for example, EBV Callback Site) and a URL prefix (for example, ebvcallback).
5. Click Create.

## Configure Guest User Access

1. From the Workspace, select Builder.
2. Click the Settings icon (⚙), and then select General.
3. Select Public Access.
4. Under Guest User Profile, click the link for the site's guest profile (for example, EBV Callback Site Profile).
5. On the Profile page, make these updates:
    
    - Apex Class Access: Click Edit and then add PACallbackHandler and EBVCallbackService.
    - Administrative Permissions: Turn on Apex REST Services and API Enabled.
    - General User Permissions: Turn on Use Any API Auth.
6. Save your work.

## Make the Endpoint Public

1. From Builder, Publish your site.
2. Go to Workspace | Administration | Preferences.
3. Turn on Allow guest users to access public APIs.
4. Go to Administration | Settings, and then click Activate.
5. To verify the endpoint, from Setup, enter Sites in the Quick Find box, and then select Sites from the User Interface category. Select your site, and confirm the domain and path in the Custom URLs section.

## Set the Callback URL

Your callback URL uses this format:`https://<your-community-domain>/<your-path>/services/apexrest/ebv/callback`

For example: `https://ebv-callback.mycompany.my.site.com/ebvcallbackvforcesite/services/apexrest/ebv/callback`

1. From Setup, find and select **Flows**.
2. Open the Verify Patient Eligibility and Benefits flow.
3. From the Toolbox, select the CallbackUrl constant.
4. Enter your callback URL in the value field, and then select **Done**.
5. Select **Save as New Flow** and then activate it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    Make note of the name of the new flow. You'll need it when you [Configure the Referral Management: Automate Clinical Service Request Review Orchestration Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_csr_flow_orchestration.htm&release=264.0.0&type=5 "To complete the basic setup to support clinical service requests, verify a few details and then activate the Referral Management: Automate Clinical Service Request Review orchestration flow.").

## Deploy the FHIR System Integration and Create Credentials

1. From Setup, find and select **MuleSoft Direct**.
2. If prompted, enter your MuleSoft login credentials.
3. Enable the FHIR System Integration in Real Time Using Generic FHIR Client app.
    1. In the Available Assets section of the MuleSoft Direct page in Setup, **Enable** the FHIR System Integration in Real Time Using Generic FHIR Client app.
    2. Enter a name, and select a business group, environment, and deployment target.
    3. Select **Next**.
    4. Select Basic Authentication, and then enter the Base URL, User Name, and Password for your EHR system.
    5. Select **Proceed**.
    6. View the FHIR System Integration in Real Time Using Generic FHIR Client app in MuleSoft Exchange.
    7. Select **Request access**.
    8. Select your API Instance and Application, and then select **Request access**.
    9. Take note of the Client ID and Client Secret. You’ll need it when you create the named credential.

## Create a Named Credential for the FHIR System Integration in Real Time Using Generic FHIR Client App

1. From Setup, find and select **Named Credential**.
2. Select **New Legacy** from the New dropdown menu.
3. Create a named credential with these values.
    
     
    | Field | Value |
    | --- | --- |
    | Label | A user-friendly name of your choosing |
    | Name | GFCCredentials |
    | URL | The URL of your MuleSoft Endpoint for the EHR connected to the FHIR System Integration in Real Time Using Generic FHIR Client App |
    | Identity Type | Named Principal |
    | Authentication Protocol | Password Authentication |
    | Username | Your FHIR System Integration in Real Time Using Generic FHIR Client app Client ID |
    | Password | Your FHIR System Integration in Real Time Using Generic FHIR Client app Client Secret |
4. Save your work.
5. Verify that the Verify Patient Eligibility and Benefits flow is active.