---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62f3910b782de4e82767ac75b2b866dbbcf681c9eaab8128c68fe6eab25ab69b
title: Recruit a Registered or Nominated Provider to a Payer Network
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_network_management_recruit_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_network_management_recruit_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 062d40d512fa6cde7a08f2903bba933f4c78becb42af6a78f92e7d0bea7e46fb
description: When a provider registers with the network or nominates a peer through the portal, Salesforce creates a lead record. As a recruiting specialist at the payer’s office, use the lead record to initiate a conversation with the provider, validate their information, and complete the recruitment process.
products:
  - Health
release: "264"
---
# Recruit a Registered or Nominated Provider to a Payer Network

When a provider registers with the network or nominates a peer through the portal, Salesforce creates a lead record. As a recruiting specialist at the payer’s office, use the lead record to initiate a conversation with the provider, validate their information, and complete the recruitment process.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150498e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150498e66 ">To recruit registered providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150498e66 ">Health Cloud Provider Network Management permission set</td>

          </tr>
        </tbody>
      </table>

This provider recruiting business process helps you to find the best provider candidates and get them through the application process quickly. Validate and update provider information such as demographic details, professional information, and service location. You can verify the provider information over a call either with the provider directly or with someone who can speak for them. You can also reschedule the call to a later date and time.

1. Go to the Lead record created for the registered or nominated provider.
2. Click **Recruitment**.
3. After confirming that the caller is either the provider or someone who can speak for them, select **Yes** and click **Next**.
    
    If the caller isn’t the applicant and isn’t willing to speak for the applicant, select **No** for all the questions, and enter the caller's details and the date and time of when to call back. Salesforce creates a task record and associates it with the caller and provider lead for tracking purposes.
4. Confirm the applicant's personal information and make updates, if necessary.
5. Select a specialty role.
6. Select a payer network, and click **Next**.
7. Enter the provider’s Council for Affordable Quality Healthcare (CAQH) ID and National Provider Identifier (NPI).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Health Cloud has built-in integration with the NPI registry but not with CAQH. Reach out to your Salesforce admin if you need CAQH integration.
8. Confirm the applicant's professional details. Make updates, if necessary, and click **Next**.
9. Confirm the applicant's primary service location and click **Next**.
10. Attest the applicant's details and give your confirmation.
11. Click **Submit**.

And you're done! You see a confirmation indicating the completion of recruitment.

Salesforce converts the lead to a person account. It also creates Healthcare Provider, Healthcare Provider Npi, Healthcare Provider Specialty, and Individual Application records. Then, Salesforce sends the provider portal credentials to the provider through email.

The provider receives an email with the credentials to log into the provider portal, and they can reset their password. The provider has now started on their journey in the payer’s network. Next, the provider goes through a credentialing process.