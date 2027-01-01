---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ec72503960985e36da9f798331eca3c68a0a321aa739d785e65ab484b76cd44
title: Create a Call Origination Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_call_origination_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_call_origination_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be74e8babcc7d35d03b71eff7a25e7f80d2e24b5ec9a43bb4802f4ad162db914
description: Automate business workflows, including updating the Caller ID (CLI) shown to the customer, by evaluating real-time CRM data, rather than relying on one static, org-wide number. The flow runs in headless configuration and synchronously right after a rep places an outbound call, before the call reaches the carrier, so the CLI is resolved automatically per call with no effort from the rep.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Call Origination Flow

Automate business workflows, including updating the Caller ID (CLI) shown to the customer, by evaluating real-time CRM data, rather than relying on one static, org-wide number. The flow runs in headless configuration and synchronously right after a rep places an outbound call, before the call reaches the carrier, so the CLI is resolved automatically per call with no effort from the rep.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19425e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19425e65 ">To open, edit, or create a flow in Flow Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19425e65 ">
            <p style="margin-bottom:0;">Agentforce Contact Center Admin (Salesforce Voice) permission set.</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are some use cases where you can use call origination flows to customize the native contact center to fit your needs.

- Dynamic CLI by region or brand — Resolve a CLI matching the customer's geography or business unit instead of a fixed default. For example, a UK rep calling a UK customer gets a local CLI, improving answer rates.

Only one Call Origination Flow can be attached to a given Voice Configuration at a time. Your org has an out-of-the-box sample flow, Resolve Outbound Caller ID, that checks the number being dialed and decides whether it's a US or international number, then sets the appropriate resolved caller ID accordingly. Duplicate the flow and then edit it to assign a CLI number to a specific rep in your org or customize it further for your specific business needs.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Resolve Outbound Caller ID** and save it as a new flow.
3. The system passes these inputs to the flow:
    
    - `agentId` — the user ID of the rep placing the call
    - `dialedInNumber` — the number the rep dialed
    
    ![Flow Builder Toolbox Manager tab showing the agentId and dialedInNumber variables highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_cof_toolbox_variables.png)
4. If the dialed number starts with +1, edit the Action element, **Get US Voice Caller Id**, to set the Caller ID to the number that you want displayed to the receiver. You can select numbers with outbound calling capability that are also available for CLI.
    
    ![Edit Get Voice Caller IDs window for the Get US Voice Caller Id action, with a US Caller ID entered and the output stored in resolvedCli](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_cof_get_us_caller_id.png)
5. Edit the assignment element, **Set US Resolved CLI**, to set status to SUCCESS.
    
    ![Set US Resolved CLI assignment element with the status variable set to equal SUCCESS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_cof_set_us_resolved_cli.png)
6. If the dialed number doesn’t start with +1, edit the Action element, **Get International Voice Caller Id**, to set the Caller ID to the number that you want displayed to the receiver. You can select numbers with outbound calling capability that are also available for CLI.
    
    ![Get International Voice Caller Id action with an international Caller ID entered and the output stored in resolvedCli](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_cof_get_intl_caller_id.png)
7. Edit the assignment element, **Set International Resolved CLI**, to set status to SUCCESS. The flow finishes after either branch, leaving `resolvedCli` and `status` set for the calling process to use.
    
    ![Set International Resolved CLI assignment element with the status variable set to equal SUCCESS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_cof_set_intl_resolved_cli.png)
8. Save and activate your flow.
9. You can now [add your flow to a voice configuration](https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_voice_configuration.htm&release=264.0.0&type=5 "Use a policy container to define calling rules—call origination flow, fallback Caller ID, and region settings—and assign them to users, profiles, or the org. Centralize control over how reps' calls behave, letting different teams get their own dialing identity and regional defaults while ensuring org-wide compliance.") so that it’s automatically triggered when the rep makes a call.

If a flow is assigned to the rep's Voice Configuration and it returns `resolvedCli`, that CLI is used. If no flow is assigned, or the flow doesn't return a CLI, the Fallback Caller ID on the Voice Configuration is used. If the Voice Configuration has no Fallback Caller ID set, the [org-wide default CLI](https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_cli.htm&release=264.0.0&type=5 "Set a 10-digit long code or toll-free number that supports outbound calling as your default Caller Line Identification (CLI) number. The CLI number must be associated with a voice channel.") is used.