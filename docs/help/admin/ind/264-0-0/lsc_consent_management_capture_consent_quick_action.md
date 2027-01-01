---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb5846f3b446c21ec804bab8d3ca51b53a37a0e0c7abd44eb27674ef7be70db8
title: Configure the Capture Consent Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_capture_consent_quick_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_capture_consent_quick_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dbd82fe9b525773e947b13459128e79c8b0a663bde6e3a1cd2246bc3a1f332a
description: Streamline the Consent Management workflow and reduce the navigation time by creating a quick action and adding it to the Account or Visit record page.
products:
  - Life Sciences
release: "264"
---
# Configure the Capture Consent Quick Action

Streamline the Consent Management workflow and reduce the navigation time by creating a quick action and adding it to the Account or Visit record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259379e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259379e68 ">To add a quick action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259379e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, make sure that your users have Read and Write access to the CommSubscriptionConsent, CommSubConsentCmplSnpsht, and DigitalSignature objects.

1. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&release=264.0.0&type=5 "Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.") for capturing consent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note For Action Name, select **Capture Consent**.
2. Add the quick action to the Salesforce object’s page layout.
    1. From the object management settings of the Salesforce object for which you created the quick action, select **Page Layouts**.
    2. Select the page layout you want to add the quick action to.
    3. Drag the Capture Consent quick action from the palette into the Salesforce Mobile and Lightning Experience Actions section.
    4. Save your changes.

#### See Also

- [Capture a Customer's Consent and Communication Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_update_consents.htm&release=264.0.0&type=5 "Update the communication subscriptions and channel preferences of healthcare professionals (HCPs) directly from an account’s record page. Plan and execute your outreach strategies better by seeing an HCP’s consent status and communication preferences, all in one place. Capture consent directly from an Account or a Visit record page using the Capture Consent quick action.")