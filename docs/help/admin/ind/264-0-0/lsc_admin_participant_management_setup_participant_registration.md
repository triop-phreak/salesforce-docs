---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9169265cf8e92821c8f197a88dacae85ddbacf34ba3973150672e572c94f49e2
title: Set Up the Omniscript for Candidate Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_participant_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_participant_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec50ba5dcb9dea2eafe48d2fc6550a400f32816f8b45195ca9c904a72a91b7f1
description: With Omnistudio components, you can provide a quick registration experience for your users. Set up the registration and manage duplicate registration scenarios to ensure candidates are registered for clinical trials.
products:
  - Life Sciences
release: "264"
---
# Set Up the Omniscript for Candidate Registration

With Omnistudio components, you can provide a quick registration experience for your users. Set up the registration and manage duplicate registration scenarios to ensure candidates are registered for clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62294e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e66 ">To edit and update Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e66 ">Omni Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e66 ">To manage candidate registration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62294e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

Before you set up the TrialManagement\_CandidateEligibilityAndRegistrationMerged Omniscript, complete the prerequisites.

- Create an Authorization Form Text record. Before you create the record, make sure that you create an Authorization Form record and an Content Document record.
- [Set Up Person Accounts.](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&type=5&language=en_US) The topic linked here explains how to set up person accounts in Health Cloud. However, you can refer to the topic to follow the steps to set up person accounts in Life Sciences Cloud.

1. From the App Launcher, find and select **Omniscripts**.
2. Create a version of the TrialManagement\_CandidateEligibilityAndRegistrationMerged Omniscript, and then click **Edit Form**.
3. Add the Authorization Form Text record details and Person Account record Id to the Omniscript.
    1. In the Omniscript version that you created, select the CandidateRegistrationRequiredIds set values element.
    2. In Set Values Properties, update the AuthorizationFormTextId and RecordTypeId values.
    3. Save your changes.
4. Set up reCAPTCHA.
    1. Get the Site Key and Secret Key from [https://www.google.com/recaptcha](https://www.google.com/recaptcha). For more information, see [Get the Site Key and Secret Key from ReCaptcha](https://help.salesforce.com/s/articleView?id=service.workdotcom_quemgmt_set_up_captcha_googlekeys.htm&type=5&language=en_US).
    2. From Setup, find and select **Web-to-Case HTML Generator**.
    3. On the Setup page, click the lookup icon next to the **reCAPTCHA API Key Pair** field.
    4. On the Lookup page, click **New**, and then enter the API Key Pair Nickname, Site Key, and Secret.
    5. Save your changes.
5. Add the reCAPTCHA details to the Omniscript.
    1. From the App Launcher, find and select **Omniscripts**
    2. Find and open the Omniscript version that you created.
    3. On the Omniscript page, select **SiteGoogleCaptchaDetails**.
    4. In Set Values Properties, update the SiteCaptchaAPIKeyPairNickName and SiteCaptchaKey values.
    5. Activate the Omniscript version.
6. Add reCAPTCHA settings to the experience cloud site. For more information, see [Set Up ReCaptcha](https://help.salesforce.com/s/articleView?id=service.workdotcom_quemgmt_set_up_captcha.htm&type=5&language=en_US).
7. Update the Duplicate Management settings to avoid duplicate registrations.
    1. From Setup, in the Quick Find box, enter Matching Rules, and then select **Matching Rules**.
    2. Activate the Standard Person Account Matching Rule.
    3. From Setup, in the Quick Find box, enter Duplicate Rules, and then select **Duplicate Rules**.
    4. Click **New Rule**, and then select **Person Account**.
    5. On the Duplicate Rules setup page, enter a rule name, description, actions, and conditions. For more information, see [Customize Duplicate Rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_create.htm&language=en_US).
    6. For Record-Level Security, select **Bypass Sharing Rules**.
    7. Save your changes.
    8. Activate the rule.
    9. To create duplicate rules for Lead, repeat steps d to h.

- **[Impact of Duplicate Rules in Candidate Registration](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_duplicate_rules_impact.htm&release=264.0.0&type=5)**  
    In Candidate Registration, the behavior of account creation and associated records is determined by whether duplicate rules are enabled. Candidate registration for a trial results in the creation of an account record and an associated research study candidate record. Registration for future trials results in the creation of a lead record and a consent record.