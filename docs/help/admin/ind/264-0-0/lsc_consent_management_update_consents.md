---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f84de58baa97111dd4460401e0b55a032aff4e89375d6cd4d8be8c77a39d854
title: Capture a Customer's Consent and Communication Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_update_consents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_update_consents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f58185597977d779dce6fec6c48b663e08604f2663996a5865e381a3222c3171
description: Update the communication subscriptions and channel preferences of healthcare professionals (HCPs) directly from an account’s record page. Plan and execute your outreach strategies better by seeing an HCP’s consent status and communication preferences, all in one place. Capture consent directly from an Account or a Visit record page using the Capture Consent quick action.
products:
  - Life Sciences
release: "264"
---
# Capture a Customer's Consent and Communication Preferences

Update the communication subscriptions and channel preferences of healthcare professionals (HCPs) directly from an account’s record page. Plan and execute your outreach strategies better by seeing an HCP’s consent status and communication preferences, all in one place. Capture consent directly from an Account or a Visit record page using the Capture Consent quick action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178393e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178393e66 ">To view and edit consents on the web and mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178393e66 ">
              <p>Life Sciences Field Sales Representative</p>
              <p>OR</p>
              <p>Life Sciences Field
                Medical</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Life Sciences Key Account Management</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click **Accounts**.
3. From the list of accounts, select the one you want to update consent for.
4. In the Account Record page, select the **Capture Consent** quick action. Alternatively, you can click the **Consent** tab, and then click **Edit**.
5. Select the radio buttons to update channels and subscriptions as needed.
6. Add proof of consent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The proofs that you must add depend on how your Salesforce admin configured the consent proof settings. If your admin requires at least one proof, add any one of the available proofs. Otherwise, add every required proof.
    
    - To attach a file, go to the **Attachments** tab, and then select **Upload Files**.
    - To record a reference to a paper consent form, go to the **Document Reference** tab, and then enter the reference.
    - To record that the HCP gave verbal consent, go to the **Verbal Consent** tab, and then select **I received verbal consent for the chosen communication preferences**.
    - To capture the HCP's signature in the mobile app, go to the **Signature** tab.
7. Add a channel value.
    1. Click **Manage Channels**, and then click **+New**.
    2. In the New Channel window, select the channel type and the channel value.
    3. To add a new channel value, click **+New Value** and enter the contact point value details.
        
        You can create values for contact point email, contact point social, and contact point phone.
8. Edit an existing channel value.
    1. In the Manage Channels window, click ![Consent page edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_consent_management_edit_icon.png) to edit the channel.
    2. Select a channel value.
    3. To add a new channel value, click **+New Value**.
9. Save your changes.
10. Acknowledge the terms and conditions and select **I Agree**.
11. To send a confirmation email to your users, select **Send email consent confirmation**.
12. Save your changes.

#### See Also

- [Configure the Capture Consent Quick Action](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_capture_consent_quick_action.htm&release=264.0.0&type=5 "Streamline the Consent Management workflow and reduce the navigation time by creating a quick action and adding it to the Account or Visit record page.")
- [Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management.htm&release=264.0.0&type=5 "Capture, synchronize, and honor the communication preferences of healthcare professionals across different subscription topics and channels. Use Consent Management to limit outreach to healthcare professionals who have provided consent and stay compliant with data privacy regulations.")