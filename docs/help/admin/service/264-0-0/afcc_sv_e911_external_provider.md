---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d1dc0ceecc0fa82c97a7003ea7e8a3e1ad6f337e3a4a09aace0b152a1aa7bd9
title: Set Up Emergency Calling with an External Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_e911_external_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_external_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5fcc53722e3fc7de7562e0eb5e5253419dc599c908836ec2fb9d1f25dd87cd7
description: Route emergency calls from your Bring Your Own Carrier numbers to your carrier's SIP trunk. Your external provider resolves the rep's location and callback number and routes the call to the Public Safety Answering Point (PSAP).
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Emergency Calling with an External Provider

Route emergency calls from your Bring Your Own Carrier numbers to your carrier's SIP trunk. Your external provider resolves the rep's location and callback number and routes the call to the Public Safety Answering Point (PSAP).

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27133e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27133e72 ">To set up emergency calling with an external provider:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27133e72 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set </p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up a SIP trunk](https://help.salesforce.com/s/articleView?id=service.afcc_sv_byoc_set_up_trunk.htm&release=264.0.0&type=5 "Define how calls flow between your carrier and Salesforce by setting up a trunk. The trunk connects your voice carrier to Salesforce through a Session Initiation Protocol (SIP) trunk, enabling seamless inbound and outbound calls in your contact center. Each trunk configuration securely stores the essential configuration—trunk details, authentication credentials, and routing endpoints—that defines exactly how calls flow between your carrier and Salesforce.") for your carrier.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Salesforce routes emergency calls to your carrier's SIP trunk. Your carrier, or the third-party vendor that it uses, is responsible for resolving the dispatchable location and callback number and for delivering the call to the PSAP. Work with your carrier to confirm their emergency calling capabilities and to give them the physical address where each number is used.

1. From Setup, use Quick Find and search for **Emergency Calling Services**, and open **Emergency Calling Services**.
2. In the **Providers** section, click **Add a Provider**.
3. Select **External Provider**. If you don't have a SIP trunk yet, click **Go to Trunks** to create one, and then return to this page.
4. For **Provider SIP Trunk Name**, select a trunk.
5. Save your changes.
6. In the **Routing** section, select your external provider from **Provider**, and then save your changes. You can select only one provider at a time. If you also have Salesforce configured as a provider, its configuration is retained and you can switch back later.
7. Turn on **Emergency Calling Services**.

## Manage External Provider

After you set up your external provider, you can manage it from the Emergency Calling Services page.

1. To use a different trunk, from the **External Provider** section, select another trunk from **Provider SIP Trunk Name**, and then save your changes.
2. To switch providers, in the **Routing** section, select a different provider from **Provider**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note To use Salesforce as your provider, you need a Voice number lease license. Contact your account executive for a voice number lease license.
3. To stop routing emergency calls, turn off **Emergency Calling Services**.
    
    Outbound emergency calls aren't delivered to your carrier until you turn the service on again. However, your configuration is saved and you can turn on emergency calling services again at any time.