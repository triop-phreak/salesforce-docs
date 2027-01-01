---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7deaabf80d8967b2b59f0ec6e2441bb734134c3990f8690d5e0d2865285b2124
title: Use a Third-Party Email Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_use_third_party_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_use_third_party_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3093da5fcad387d5865766666c51c3c1026bde53ef3e2bae530151682a87e4cf
description: The Life Sciences Customer Engagement managed package includes the EmailQueueProcessor Apex interface to integrate with a third-party email service provider and handle email operations. Create an Apex class that implements the EmailQueueProcessor interface.
products:
  - Life Sciences
release: "264"
---
# Use a Third-Party Email Service

The Life Sciences Customer Engagement managed package includes the EmailQueueProcessor Apex interface to integrate with a third-party email service provider and handle email operations. Create an Apex class that implements the EmailQueueProcessor interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71974e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71974e66 ">To access the EmailQueueProcessor Apex interface:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71974e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71974e66 ">To define an Apex class:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71974e66 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

1. Open the Setup menu, and then select **Developer Console**.
2. Create a global Apex class that implements the Lsc4ce.EmailQueueProcessor interface.
3. In the Apex class, include all methods and match the method signatures. To omit a method’s logic, leave the method body blank. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d71974e117-option">Method</th>

            <th style="vertical-align:bottom;text-align:left;" id="d71974e117-desc">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e130"><samp class="parmname">initialize(List&lt;LifeScienceEmail&gt; records)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e130">Initializes resources and setup for the third-party email service and prepares to
              process Life Science Email records.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e140"><samp class="parmname">setParameters(Map&lt;String, Object&gt; parameters)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e140">We recommend leaving this method empty.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e150"><samp class="parmname">addMessage(LifeScienceEmail lScEmail)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e150">Converts a Life Science Email record to the third-party service’s format and validates
              the email before adding it to the queue. Returns <code>true</code> if
              successful.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e163"><samp class="parmname">exceededLimits()</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e163">Checks if the current email batch size exceeds limits for the third-party service.
              Returns <code>true</code> if the batch size exceeds limits.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e177"><samp class="parmname">canExceedLimits(Integer emails)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e177">Checks if sending the specified number of emails exceeds email sending limits. Returns
              <code>true</code> if sending exceeds limits.
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e190"><samp class="parmname">sendEmail()</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e190">Sends the queued emails through the third-party service and returns a list of error
              messages. Returns a null value if the email is sent successfully.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e200"><samp class="parmname">cleanUp(List&lt;LifeScienceEmail&gt; emails)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e200">Updates the status of processed Life Science Email records.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e210"><samp class="parmname">updateAttemptStatus(List&lt;LifeScienceEmail&gt;
                emailAttemptsToProcess)</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e210">
              <p>Contains your custom logic to retrieve engagement data from your email service provider or
                another source, parse it, and update the appropriate fields on the Life Science Email
                records. Returns the updated list of records.</p>
              <p>Don't include save operations in this method. Salesforce saves the records after the
                method returns the updated list.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d71974e117-option" id="d71974e226"><samp class="parmname">finish()</samp></th>

            <td style="vertical-align:top;" headers="d71974e117-desc d71974e226">Performs any final actions or cleanup when called by the Track Email Status batch job
              after all batches are processed.</td>

          </tr>
        </tbody></table>
4. Save your changes.
5. If needed, create a named credential and external credential to store API keys securely.
    
    See [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm).
6. From the Email Settings page in the Admin Console, [configure email settings](https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings.htm&release=264.0.0&type=5 "Customize the behavior of email templates and the email queue, and define how field users can use email templates in the field. Optimize email delivery, tracking, and consent management. For granular control, apply settings for the entire org, for certain profiles, or for specific users.") to control how the batch job sends emails and tracks status.
    1. In the Email Service field, enter the name of your Apex class.
    2. In the Days to Track Status field, enter the number of days in the past to look for records.
    3. In the Status Tracking Batch Size field, enter the number of records to process in each batch.

After you add your Apex class on the Email Settings page in the Admin Console, the Track Email Status batch job uses it to update the status and tracking information on Life Science Email records. The batch job runs on a schedule that you configure on the Email Jobs page in the Admin Console. See [Schedule Email Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_email_schedule_jobs.htm&release=264.0.0&type=5 "Email jobs enable efficient and timely large-scale communication with healthcare professionals (HCPs) and healthcare organizations (HCOs). Schedule jobs to send emails at specific times or intervals. Track email status and collect engagement metrics for sent emails.").

When the job runs, it performs these actions in sequence.

- Fetches Life Science Email records with a status of `Success` that were created within the number of days defined by the Days to Track Status setting.
- Retrieves your Apex class from the Email Service setting.
- Calls the `updateAttemptStatus` method in your Apex class with a batch of records. The batch size is defined by the Status Tracking Batch Size setting.
- Continues calling `updateAttemptStatus` with more batches until all records are processed.
- Calls the `finish` method after all batches are processed.

- **[EmailQueueProcessor Interface](https://help.salesforce.com/s/articleView?id=ind.lsc_emailqueueprocessor_interface.htm&release=264.0.0&type=5)**  
    The EmailQueueProcessor interface handles email operations for a third-party email service, including sending emails and updating the tracking status in Salesforce. You can add additional implementations for different email service providers.
- **[EmailQueueProcessor Example](https://help.salesforce.com/s/articleView?id=ind.lsc_emailqueueprocessor_example.htm&release=264.0.0&type=5)**  
    This example creates an Apex class that implements the EmailQueueProcessor interface to integrate a third-party email service with Life Sciences Cloud for Customer Engagement.

#### See Also

- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)