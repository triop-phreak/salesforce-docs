---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ade75ee1e26007fe703d53283819b42738ebaa97eca743d6eac0ca2f72d87d4
title: Create Long Code SMS Channels (International)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sms_longcode_intl.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sms_longcode_intl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab1cd1c194c8cf5ebaca993812ab4df9758aee06481a7bdd0c49409661fe463
description: If you're outside of the US and Canada, you'll need to submit the number request form to register a ten-digit long code number for a new SMS channel in Service Cloud.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Long Code SMS Channels (International)

If you're outside of the US and Canada, you'll need to submit the number request form to register a ten-digit long code number for a new SMS channel in Service Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_sms_longcode_intl__d330e672"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sms_longcode_intl__d330e672" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced SMS channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced Apple Messages for Business, Enhanced
              LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If enabled, the Agentforce Brand Registration Assistant can help validate and process the 10DLC brand registration information that is input. This tool uses generative AI, which is known to include inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23781e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">To set up Messaging:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">Configure Messaging</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">To view SMS channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">To create SMS channels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e103 ">
              <p>System Administrator AND Configure Messaging</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Configure Messaging AND Customize
                Application AND Manage Auth. Providers AND View Setup and Configuration AND Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Complete the steps in [Get Started with Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_prepare.htm&release=264.0.0&type=5 "Ready to set up a Messaging channel in Salesforce? First, turn on Messaging in Setup and give service reps and supervisors access. Then, configure your routing preferences and add Messaging to the Service Console.").
2. From Setup, in the Quick Find box, enter Messaging Settings, and select **Messaging Settings**.
3. Click **New SMS Code**.
4. Select a country. Long Code Internationals gets automatically selected for Code Type.
5. Click **Next**.
    
    The International Long Code window appears.
6. Enter the required details and select the quantity of codes required.
7. Click **Next**.
    
    The Request Internal Numbers window appears.
8. Click **Download Number Order Form** to download the number request form.
    
    This form is different for each country based on the country's policies.
9. Fill the number request form with the required details and upload it.
10. Click **Submit**.
    
    The number registration process completes and you will receive an email from messagingregistration@salesforce.com. If you don’t receive an email, check your spam folder.

After you receive the email and the status of your SMS code request changes to Ready or Completed, [convert the SMS code to SMS channel](https://help.salesforce.com/s/articleView?id=service.messaging_sms_codes_to_channels.htm&release=264.0.0&type=5 "You can convert your approved SMS codes to SMS channels in bulk or individually without raising a support ticket with Salesforce.") and [activate the channel](https://help.salesforce.com/s/articleView?id=service.messaging_activate_deactivate.htm&release=264.0.0&type=5 "Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.").

The email wait time varies by country. See this table for an estimate.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23781e278">Country</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23781e281">Timeline</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Australia (AU)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Austria (AT)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Belgium (BE)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">8-9 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Brazil (BR)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-6 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Canada (CA)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">1 week</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Finland (FI)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Germany (DE)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Hong Kong (HK)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-8 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Hungary (HU)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Ireland (IR)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-6 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Norway (NO)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Portugal (PT)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Singapore (SG)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Spain (ES)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Sweden (SE)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Switzerland (CH)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Taiwan (TW)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">
              <p>4-6 weeks</p>
              <p style="margin-bottom:0;">Taiwan has a monthly minimum of 100,000 outbound messages. If this minimum
                isn't met, the provider reclaims the number.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">United Kingdom (GB)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">2-4 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">United States (US)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">1 week</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Denmark (DK)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-6 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Malaysia (MY)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-8 weeks</td>

          </tr>
          <tr class="">
            <td data-label="Country" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e278 ">Poland (PO)</td>

            <td data-label="Timeline" class="slds-cell-wrap" style="vertical-align:top;" headers="d23781e281 ">4-6 weeks</td>

          </tr>
        </tbody>
      </table>