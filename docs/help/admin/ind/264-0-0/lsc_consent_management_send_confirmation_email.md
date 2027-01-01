---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45e68f444ae527042fcbd7347e60fa70eff256e617f219d30cc9c70b3f02137c
title: Send a Confirmation Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_send_confirmation_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_send_confirmation_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfc5788fc095f68d41346f3de79ab3150929d16808c20e37abafd95f54a72776
description: Send a personalized follow-up email to a healthcare professional (HCP) after you capture their consent or signature.
products:
  - Life Sciences
release: "264"
---
# Send a Confirmation Email

Send a personalized follow-up email to a healthcare professional (HCP) after you capture their consent or signature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109359e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109359e64 ">To set up and configure Consent Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109359e64 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Consent confirmation emails are sent automatically when an HCP’s consent or signature is captured. To send the email to the correct recipient, Life Sciences Cloud for Customer Engagement automatically selects the primary Contact Point Email associated with the account that has the highest preference rank. Sent emails appear in the account’s Activity History.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To send emails from Salesforce, Life Sciences Consent Management requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US).

1. [Create an email template](https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_upload_create.htm&release=264.0.0&type=5 "Upload ZIP files to create email templates that help field users draft emails faster.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    When creating a new email template, select the Template for consent acknowledgement checkbox to ensure the template is available for consent confirmation emails.
    
    After you create an email template, copy its record ID from the Life Sciences Email Templates object. You’ll need this ID when you set up the Apex trigger in Step 4.
2. To use the email template for consent confirmation, select **Template for consent acknowledgment**.
3. [Create a metadata cache configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") for the LifeSciEmailTemplate object.
    
    For consent confirmation emails, when creating the configuration set, add this condition in the Where Clause.
    
    ```
    AND HasSendConsentAcknowledgement = FALSE
    ```
4. [Generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).
5. To send a consent confirmation email, create an Apex Trigger on the Communication Subscription Consent object.
    
    The Apex trigger runs when a consent record is created or updated, queries the required email template and recipient details, and calls the Salesforce-provided Apex email send service to deliver the confirmation email.
    
    1. Click the Quick Action Menu ![Quick Action Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png), then click **Developer Console**.
    2. Click **File**, then **New**, and then **Apex Trigger**.
    3. Paste this sample Apex trigger code.
        
        ```
        trigger ConsentReceiptTrigger on CommSubscriptionConsent (after insert, after update) {
            for (CommSubscriptionConsent consent : Trigger.new) {
                String accountId;
                
                // Try to get the Account Id from the Consent Giver field
                String consentGiverId = consent.ConsentGiverId;
                if (consentGiverId != null && consentGiverId.startsWith('001')) {
                    accountId = consentGiverId;
                } else {
                    // If we can't get it from the Consent Giver field, try to get it from the Contact Point field
                    String parentId;
                    String contactPointId = consent.ContactPointId;
                    if (contactPointId != null && contactPointId.startsWith('9Vl')) {
                        // ContactPointEmail
                        List<ContactPointEmail> cpeList = [SELECT ParentId FROM ContactPointEmail WHERE Id = :contactPointId];
                        if (cpeList.size() > 0) {
                            parentId = cpeList.get(0).ParentId;
                        }
                    } else if (contactPointId.startsWith('8lW')) {
                        // ContactPointAddress
                        List<ContactPointAddress> cpaList = [SELECT ParentId FROM ContactPointAddress WHERE Id = :contactPointId];
                        if (cpaList.size() > 0) {
                            parentId = cpaList.get(0).ParentId;
                        }
                    } else if (contactPointId.startsWith('0Ow')) {
                        // ContactPointPhone
                        List<ContactPointPhone> cppList = [SELECT ParentId FROM ContactPointPhone WHERE Id = :contactPointId];
                        if (cppList.size() > 0) {
                            parentId = cppList.get(0).ParentId;
                        }
                    } else if (contactPointId.startsWith('1Lf')) {
                        // ContactPointSocial
                        List<ContactPointSocial> cpsList = [SELECT ParentReferenceRecordId FROM ContactPointSocial WHERE Id = :contactPointId];
                        if (cpsList.size() > 0) {
                            parentId = cpsList.get(0).ParentReferenceRecordId;
                        }
                    }
                    
                    // If the Parent of the ContactPoint was an Account, set the Account Id
                    if (parentId.startsWith('001')) {
                        accountId = parentId;
                    }
                }
                
                // Only continue if we have a valid Account ID (if not, then it wasn't an account that had consent updated)
                if (!String.isEmpty(accountId)) {
                    String emailTemplateId; // Must be a Life Science Email Template ID with 'Send Consent Acknowledgment' = true
                    
                    // Handle Insert vs Update
                    if (Trigger.isInsert) {
                        // Handle Different Consent Statuses
                        String status = consent.PrivacyConsentStatus;
                        if (status != null && status.equals('OptIn')) {
                            emailTemplateId = '1LLWs000000YtbZOAS';
                        } else if (status != null && status.equals('OptOut')) {
                            emailTemplateId = '1LLWs000000dB8TOAU';
                        }
                    } else if (Trigger.isUpdate) {
                        // Handle Different Consent Statuses. Can handle any/all Statuses. Can also compare the old value to the new value
                        CommSubscriptionConsent oldConsent = Trigger.oldMap.get(consent.Id);
                        String oldStatus = oldConsent.PrivacyConsentStatus;
                        String status = consent.PrivacyConsentStatus;
                        if (oldStatus!= null && oldStatus.equals('OptOut') && status!= null && status.equals('OptIn')) {
                            emailTemplateId = '1LLWs000000ay2TOAQ';
                        } else if (oldStatus!= null && oldStatus.equals('OptIn') && status!= null && status.equals('OptOut')) {
                            emailTemplateId = '1LLWs000000cmrdOAA';
                        }
                    }
                    
             // Ony proceed if we hit a case that resulted in a template being set/selected
                    if (!String.isEmpty(emailTemplateId)) {
                        // Build the Parameter Map
                        Map<String, Object> paramMap = new Map<String, Object> {
                            'emailTemplateId' => emailTemplateId,
                            'accountId' => accountId,
                            'relatedId' => String.valueOf(consent.Id),
                            'relatedLookupApiName' => 'CommSubscriptionConsentId'
                        };
                        
                        // Send the Email
                        Boolean result = (Boolean)(lsc4ce.LifeScienceApi.getInstance(lsc4ce.LifeScienceApi.Command.EmailSendService).execute(paramMap));
                    }
                }
            }
        }
        ```
    4. Find the email template ID for opt-in and opt-out confirmation emails. The same template can be used for both. To find the ID, navigate to the Life Sciences Email Templates object and open the template record.
    5. In the Apex trigger sample code, replace the placeholder values assigned to emailTemplateId = with the email template ID from your org.
    6. Execute the code.