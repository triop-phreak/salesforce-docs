---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d40c4811b6bf28f1ec8a6227f1465c529577d6db6e171cdf4dc0fc8b0a07d8
title: Start the Provider Credentialing Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_network_management_credential_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_network_management_credential_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c28f99a408a9e0aa9c2d86eb2b0699868009bfd0eceb1162b880a44f34c5f673
description: As a provider who is recruited into a provider network, you receive an email with instructions to log into the Provider Portal experience cloud site and start your credentialing application process. Enter information about your education, training, or practice standards, and professional qualifications (licenses, certifications, education, and registrations).
products:
  - Health
release: "264"
---
# Start the Provider Credentialing Process

As a provider who is recruited into a provider network, you receive an email with instructions to log into the Provider Portal experience cloud site and start your credentialing application process. Enter information about your education, training, or practice standards, and professional qualifications (licenses, certifications, education, and registrations).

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35016e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35016e66 ">To start credentialing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35016e66 ">Provider Network Management for Experience Cloud Sites permission set </td>

          </tr>
        </tbody>
      </table>

- Provider Network Management’s built-in integration with NPI helps you retrieve information from the provider’s NPI profile. If you have an NPI number, your credentialing application form is automatically updated with the information from your NPI profile and you only need to verify it.
- Provider Network Management isn’t integrated with CAQH by default and requires additional configurations. If you have a CAQH number and your payer has set up CAQH integration, all your information is automatically updated from the CAQH profile.

1. Log in to the provider portal using the credentials shared with you by email.
2. Click **Start Credentialing** next to your application, and click **Next**.
3. Do one of the following:
    1. If you have a CAQH Number, click **Yes** and verify that your CAQH number is correct.
        
        Your information is automatically updated in the credentialing application based on your CAQH profile and you just need to verify the details in the following screens.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note You can’t add or modify any of the information that is displayed. If any of your professional or education information is incorrect, you need to get it changed in the CAQH system.
    2. If you don’t have a CAQH number, click **No**.
        
        Salesforce proceeds to retrieve information from your NPI profile. Your information is automatically updated in the credentialing application and you just need to verify the details in the following screens.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note You can’t add or modify any of the information that is displayed. If any of your professional or education information is incorrect, you need to get it changed in the NPI system.
4. Verify the specialty, board certification, work history, and other details in the following screens.
5. Provide your answers in the questionnaires for disciplinary actions, professional liability, health status, and Medicare.
6. Verify or change details of your billing address and click **Next**.
7. Read the consent form and agree to the terms.
8. Click **Sign Application Electronically**.
    
    Salesforce generates a DocuSign document with all your credentialing information and creates an application. The credentialing workflow creates the document based on the DocuSign template that your admin configured for your org.
9. Review the information in the credentialing application form.
10. Sign the application form.

That's it! You've completed your credentialing application form. Salesforce creates a Case record and updates the Individual Application record. You can track your application’s status using the Case record.