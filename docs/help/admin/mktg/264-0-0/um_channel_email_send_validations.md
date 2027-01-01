---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c88dd4acae90df00261d5bde85f9e370eca369cae606b58eb2d7390fd0fe6261
title: Email Send Validations in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_send_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_send_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a7bb039d35899eacda485ff159f523addef48aa627c0ac225065d9b61becf35
description: Unified Messaging automatically performs several validation checks during the email send process. These checks help protect sender reputation, ensure compliance, and reduce the likelihood of sends with rendering errors.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Email Send Validations in Unified Messaging

Unified Messaging automatically performs several validation checks during the email send process. These checks help protect sender reputation, ensure compliance, and reduce the likelihood of sends with rendering errors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note These validations occur only after send initiation. Sends that don't pass validation are reported with a Not\_Sent Send\_Status event in the EmailEngagement DMO, along with a corresponding engagement action reason. For more information, see [Email Engagement Data in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_engagement.htm&type=5&language=en_US).

To make sure your sends pass the validation checks, review these recommendations.

## Platform-Managed Validations

These validations are automatically enforced on every send, regardless of the makeup of the email content. They make sure that your email send meets system and compliance requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e57">Send validation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e60">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">From Address Authorization</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">Unified Messaging verifies that the sending email address is authorized for
                use. Sends from unapproved addresses are blocked.</p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>From address not authorized to send email.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p style="margin-bottom:0;" dir="ltr">Set up and verify authenticated From Addresses to use for your messages.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">Sending Allowance Limits</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">Unified Messaging tracks your contractual send allowance and stops sends that
                exceed your limit. <em>(Applicable only in Starter, Pro Suite, and Foundations
                  editions)</em></p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>Reached or exceeded sending allowance.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p dir="ltr">Before executing a campaign, check Usage-Based Entitlements in Setup (Company
                Information page) for remaining available Marketing Email Sends per Day/Month
                resources.</p>
              <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Marketing Considerations for Salesforce Starter and Pro
                  Suite</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">Recipient Consent Status</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">For promotional messages, Unified Messaging automatically suppresses
                sends to recipients who haven’t provided opt-in consent to the Communication Subscription
                applied to the send. If the email isn't sent to the primary recipient, it won't be sent to
                CC recipients.</p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>Tried to send promotional email to recipient without opt-in.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p dir="ltr">Ensure recipients have an explicit
                OptIn consent value before sending</p>
              <p>For more information, see</p><a name="um_channel_email_send_validations__ul_lbl_zwv_23c"><!-- --></a>
              <ul id="um_channel_email_send_validations__ul_lbl_zwv_23c">
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Marketing Considerations for Salesforce Starter and Pro
                    Suite</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tools_ref.htm&amp;type=5&amp;language=en_US" target="_blank">Understanding Consent Concepts in Marketing Cloud
                    Next</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">Hard Bounce Suppression</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">Unified Messaging prevents sends to email addresses that previously resulted in
                a hard bounce. If the email isn't sent to the primary recipient, it won't be sent to CC
                recipients.</p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>Recipient address returned hard bounce in previous send
          attempt.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p dir="ltr">Update or remove invalid email addresses from your subscriber list</p>
              <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=005103633&amp;type=1&amp;language=en_US" target="_blank">Marketing Cloud Email Bounce Management</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">Recipient Address Validation</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">Unified Messaging validates that the recipient includes an email address
                before attempting a send.</p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>Message was missing a recipient email address.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p dir="ltr">Ensure targeted individuals have a Contact
                Point Email </p>
              <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&amp;type=5&amp;language=en_US" target="_blank">Customer 360 Data Model: Individual and Contact
                  Points</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e57 ">Preference Center Configuration</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e60 ">
              <p dir="ltr">If your transactional messages include merge fields for a preference
                center (such as PCToken or UnsubUrl), Unified Messaging requires that this feature be
                enabled for your account. If it isn't, the send will fail.</p>
              <p dir="ltr"><strong>Not_Sent
                  Engagement Action reason</strong></p>
              <p dir="ltr"><code>Message wasn't sent because it
          included an unsupported preference center merge field.</code></p>
              <p dir="ltr"><strong>How to
                  pass validation</strong></p>
              <p dir="ltr">Make sure you have a published preference center
                page.</p>
              <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_pref_page_create.htm&amp;type=5&amp;language=en_US" target="_blank">Edit a Default Preference Page in Marketing Cloud
                  Next</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## CC Recipient Validations

These validations apply when CC recipients are included in a Send Email Message action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e275">Send validation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e278">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e275 ">Primary Recipient Send Gate</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e278 ">
              <p>If the primary recipient isn't sent, CC recipients aren't sent for that message attempt.
                This behavior applies to validation failures such as missing consent or hard bounce
                suppression.</p>
              <p><strong>Not_Sent Engagement Action reason</strong></p>
              <p><code>Sending failed for primary recipient, skipping CC addresses.</code></p>
              <p><strong>How to pass validation</strong></p>
              <p style="margin-bottom:0;">Resolve the primary recipient send issue and try again.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e275 ">Synthetic CC Internal Domain Suppression</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e278 ">
              <p>When synthetic CC behavior is enabled for replies only, internal CC addresses are skipped
                for the outbound CC send.</p>
              <p><strong>Not_Sent Engagement Action reason</strong></p>
              <p><code>Synthetic CC enabled. Skipping CC send for internal CC addresses.</code></p>
              <p><strong>How to pass validation</strong></p>
              <p style="margin-bottom:0;">Remove internal addresses from CC, or turn off synthetic CC for this send.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Content-Dependent Validations

Unified Messaging also checks for email content and data validity at send time. The success of these validations depends on the accuracy and completeness of your content and data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e363">Send validation</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d4884e366">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e363 ">Content and Personalization Rendering</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e366 ">
              <p dir="ltr">Unified Messaging must be able to successfully render the final email content
                for each recipient. To optimize for recipient experience, messages with rendering errors
                aren't sent.</p>
              <p dir="ltr"><strong> Not_Sent Engagement Action reason</strong></p>
              <p dir="ltr"><code>Failed to render due to syntax errors.</code></p>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p style="margin-bottom:0;" dir="ltr">Ensure that all personalization code is free of syntax errors. A rendering
                failure will suppress the send for the specific recipient.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Send validation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e363 ">Data Accuracy for Personalization</td>

            <td data-label="Details" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d4884e366 ">
              <p>Unified Messaging checks that data used for personalization is accessible and complete.
                Errors can occur if required profile attributes are missing or if there are data source
                issues.</p>
              <p dir="ltr"><strong>Not_Sent Engagement Action reason</strong></p><a name="um_channel_email_send_validations__ul_zy2_tqj_jhc"><!-- --></a>
              <ul id="um_channel_email_send_validations__ul_zy2_tqj_jhc">
                <li><code>Can't retrieve profile attributes.</code></li>

                <li><code>Invalid data graph links to specified individual.</code></li>

                <li><code>Data graph doesn't contain valid personalization information.</code></li>

              </ul>
              <p dir="ltr"><strong>How to pass validation</strong></p>
              <p style="margin-bottom:0;" dir="ltr">Ensure data graphs, profile attributes, or data sources used for
                personalization are correctly set up, and include the required, accurate data for your
                intended audience.</p>
            </td>

          </tr>
        </tbody>
      </table>