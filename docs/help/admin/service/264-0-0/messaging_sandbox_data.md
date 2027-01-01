---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dff2eb039c0660ca50a587dd733aea117a1362ff5270e26040113f99356618aa
title: Moving Messaging Data Between Sandbox and Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_sandbox_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_sandbox_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b69d92b15c34f217f28d668b50f87c04bb4e7e24babe569d292c20f5443502b1
description: Learn best practices for moving Messaging channels, data, and configurations such as messaging components between sandbox and production orgs. This article applies to sandbox-to-sandbox, sandbox-to-production, and production-to-production moves.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Moving Messaging Data Between Sandbox and Production

Learn best practices for moving Messaging channels, data, and configurations such as messaging components between sandbox and production orgs. This article applies to sandbox-to-sandbox, sandbox-to-production, and production-to-production moves.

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
            <a name="messaging_sandbox_data__d1255e822"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_sandbox_data__d1255e822" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, and Enhanced LINE channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, and Bring Your
            Own Channel</td>

        </tr>
      </tbody>
    </table>

## What’s Supported in Org-to-Org Moves

To get started, review the types of Messaging data that you can move between orgs and the method for moving each type. Change sets can be used if you’re moving data between orgs that are tied to the same production org—for example, between a sandbox and its production org. Managed packages don’t have this restriction, and can be used to move data to any org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169092e104">Type of Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169092e107">Can Move Between Orgs?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Messaging components</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">
              <p>Yes. Use a change set, managed package, or Metadata API. If you added
                translations of a messaging component in Translation Workbench, include the
                translations in your change set or managed package.</p>
              <p style="margin-bottom:0;">If you use Metadata API to
                move a Notification messaging component, the component’s association with a WABA
                ID is lost and must be reestablished in the destination org. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Omni-Channel flows and routing configurations</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Use a change set or managed package.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Custom report types</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Use a change set or managed package.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Apex triggers and workflow rules</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Use a change set or managed package.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Sensitive data rules</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">No. Recreate your rules in the destination org.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Enhanced Apple Messages for Business channel</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Can be completed in Salesforce Setup and Apple account settings with
              little to no downtime. Use the Metadata API for the migration of metadata from
              sandbox to production and vice versa.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Enhanced Facebook Messenger channel</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Can be completed in Salesforce Setup and Facebook account settings with
              little to no downtime.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Enhanced LINE channel</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Can be completed in Salesforce Setup and LINE account settings with little
              to no downtime.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Enhanced SMS channels (long code, toll-free long code, short code)</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Requires a Salesforce Customer Support case to activate the channel in the
              destination org. Moving an SMS channel from production to sandbox isn’t supported.
              Use the Metadata API for the migration of metadata from sandbox to production and
              vice versa.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e104 ">Enhanced WhatsApp channel</td>

            <td data-label="Can Move Between Orgs?" class="slds-cell-wrap" style="vertical-align:top;" headers="d169092e107 ">Yes. Can be completed in Salesforce Setup and WhatsApp account settings with
              little to no downtime. Use the Metadata API for the migration of metadata from
              sandbox to production and vice versa.</td>

          </tr>
        </tbody>
      </table>

## Best Practices for Moving Messaging Data

- Test your Messaging channel settings and routing in a sandbox. Doing so helps you find and address issues with your routing and user experience before you go live in production. It also reduces the need for moving data or channels between orgs.
- If it’s possible, use a separate number or account for testing. For example, create a test Facebook page, an internal test Apple Messages for Business account, or a test WhatsApp account. For SMS channels, Salesforce can provision trial long code and toll-free long code numbers, but not trial short codes.
- Establish the channels that you want in production, even if they remain deactivated. If you refresh your sandbox, those channels are copied to your sandbox and can save you reconfiguration time.

## Before Refreshing a Sandbox

By default, Messaging is disabled in sandboxes. When you refresh a sandbox where Messaging was enabled, several things happen in the sandbox:

- Messaging is disabled.
- The sandbox org ID is updated.
- All messaging sessions and messaging user records in the sandbox are deleted. If the sandbox contained any messaging channels that didn’t also exist in production, those channels are also deleted. Re-enabling Messaging doesn’t restore this data.
- If you re-enable Messaging in the sandbox, all messaging channels and messaging components are copied from production in a deactivated state.

To avoid issues, disable all Messaging channels in your sandbox before refreshing it.

## Moving Active Messaging Channels

The way you move an active Messaging channel from one Salesforce org to another depends on the type of channel.

In enhanced Facebook Messenger, WhatsApp, Apple Messages for Business, and LINE channels, you can maintain the same channel in both a sandbox and its production org. However, the channel can’t be active in two orgs at once.

Moving an enhanced channel involves little to no downtime. In channels other than SMS, you’ll deactivate the channel in the first org (the “source org”) and activate it in the second org (the “destination org”). If the destination org doesn’t already include a copy of the channel, you’ll use the New Channel setup flow to recreate the channel before activating it. During the time between deactivation and reactivation, messages don’t flow to and from Salesforce in the channel, including auto-responses. However, customers can still send you messages. In SMS channels, Salesforce Customer Support must enable channels for you.

If you try to activate a channel that’s still active in another org, the activation fails. If this happens:

- Deactivate the channel in the first org, and try again.
- If you don’t have access to the first org—for example, if it’s a sandbox that no longer exists—file a case with Salesforce Customer Support to deactivate it.

## Moving an Enhanced Apple Messages for Business Channel

Step 1: In the source org, deactivate the original channel.

Step 2: Optionally, use the methods listed in the table above to copy messaging components or other configurations to your destination org.

Step 3: If the destination org already contains a deactivated copy of your channel, activate the channel there. If it doesn’t, or if you want to change your destination org channel to use a commercial Apple Messages account instead of an internal testing account, use the New Channel setup flow on the Messaging Settings page to [recreate](https://help.salesforce.com/s/articleView?id=service.messaging_create_apple_channel.htm&release=264.0.0&type=5 "Create a Messaging channel where your support team helps customers using Apple Messages for Business. Customers message your business from the Apple Messages app, and service reps reply from the Service Console.") and activate your channel.

## Moving an Enhanced Facebook Messenger Channel

Step 1: In the source org, deactivate the original channel.

Step 2: Optionally, use the methods listed in the table above to copy messaging components or other configurations to your destination org.

Step 3: If your destination org already contains a deactivated copy of your channel, activate the channel there. If it doesn’t, move the page to your destination org:

- Log in to Facebook and go to the Facebook page that you want to migrate.
- Select **Settings**, then select **Advanced Messaging**. Under Connected Apps, select **Remove** next to the Salesforce Service Cloud listing.
- In the destination org, go to the Messaging Settings page in Setup.
- Click **New Channel** and [recreate](https://help.salesforce.com/s/articleView?id=service.livemessage_setup_facebook_messenger_channels.htm&release=264.0.0&type=5 "Let customers get help from your business using Facebook Messenger. Customers send messages to your Facebook page, and service reps reply from the Service Console. To control how incoming messages are routed, link an Omni-Channel flow or routing configuration to your Facebook Messenger channel.") your channel, selecting the Facebook page when prompted. Then, activate your channel.

## Moving an Enhanced LINE Channel

Step 1: In the source org, deactivate the original channel.

Step 2: Optionally, use the methods listed in the table above to copy messaging components or other configurations to your destination org.

Step 3: If your destination org already contains a deactivated copy of your channel, go to the next step. If it doesn’t, use the New Channel setup flow on the Messaging Settings page to [recreate](https://help.salesforce.com/s/articleView?id=service.messaging_line_create.htm&release=264.0.0&type=5 "Create an enhanced Messaging channel in Salesforce that's connected to the LINE messaging app, widely used in Japan. With a LINE channel, your support team can address inquiries sent over LINE directly from the Service Console.") the channel.

Step 4: In the destination org, go to the Messaging Settings page in Setup.

Step 5: Click your channel’s name to open the channel record home page. There, find the Webhook URL field and copy the field value.

Step 6: In the LINE Developers Console, go to the Messaging API tab of your channel and paste the value into the Webhook URL field. Then, click **Verify**.

Step 7: In the destination org, return to the channel record home page and activate your channel.

## Moving an Enhanced SMS Channel

For more information on how to move an Enhanced SMS channel metadata to sandbox , see [Move Enhanced SMS Channel Metadata to Sandbox](https://help.salesforce.com/s/articleView?id=service.messaging_move_sms_channel_metadata_sandbox.htm&release=264.0.0&type=5 "If you have configured enhanced SMS channels, you can move their configurations from a production org to a sandbox org for testing or development, from sandbox to sandbox, or from sandbox to production. These steps apply for enhanced long code, toll-free long code, and short code channels.")

In enhanced SMS channels, you can move a channel from sandbox to sandbox or sandbox to production. In both scenarios, you must file a case to activate the channel in the destination org. These steps apply for enhanced long code, toll-free long code, and short code channels.

Step 1: Optionally, use the methods listed in the table above to copy messaging components or other configurations to your destination org.

Step 2: File a case with Salesforce Customer Support to activate the new channel.

## Moving an Enhanced WhatsApp Channel

Step 1: In the source org, deactivate the original channel.

Step 2: Optionally, use the methods listed in the table above to copy messaging components or other configurations to your destination org.

Step 3: If the destination org already contains a deactivated copy of your channel, activate the channel there. If it doesn’t, use the New Channel setup flow on the Messaging Settings page to [recreate](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&release=264.0.0&type=5 "Set up an enhanced WhatsApp channel in Service Cloud to let your support team help customers over WhatsApp. This article also explains how to move a number from an external business service provider to your enhanced WhatsApp channel.") and activate your channel.

#### See Also

- [Activating and Deactivating Messaging Channels](https://help.salesforce.com/s/articleView?id=service.messaging_activate_deactivate.htm&release=264.0.0&type=5 "Several types of enhanced Messaging channels in Service Cloud include the option to activate, deactivate, or refresh the channel. These options give you more control over when a channel goes live. Review tips for activating a channel, deactivating a channel, and refreshing a channel’s connection to an external messaging app such as WhatsApp.")
- [Change Set Considerations for Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_change_sets.htm&type=5&language=en_US)