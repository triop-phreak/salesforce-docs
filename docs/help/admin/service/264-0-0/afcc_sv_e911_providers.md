---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ca3a658cb1d2d0ad2405849621748b2888e3145183560e061ef99300279733
title: Get e911 Compliant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_e911_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eabe2cfae258a69d1d0270c034685bcb7c1663278839dd9f9ba4f1233271e3d4
description: Meet essential compliance and safety standards by letting your service reps contact 911 emergency services directly from their workstation in any crisis. Use Salesforce-managed services through RedSky to send calls to the nearest Public Safety Answering Point (PSAP) or to the Emergency Call Center while alerting your internal emergency response team so it can respond quickly and in a coordinated way. Or send calls through your carrier's SIP trunk to an external provider.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Get e911 Compliant

Meet essential compliance and safety standards by letting your service reps contact 911 emergency services directly from their workstation in any crisis. Use Salesforce-managed services through RedSky to send calls to the nearest Public Safety Answering Point (PSAP) or to the Emergency Call Center while alerting your internal emergency response team so it can respond quickly and in a coordinated way. Or send calls through your carrier's SIP trunk to an external provider.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147964e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147964e61 ">To enable e911 services:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147964e61 ">
            <p>Agentforce Contact Center Admin (Salesforce Voice) permission set </p>
            <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Emergency Calling Providers

On the Emergency Calling Services page in Setup, you add one or both emergency calling providers and choose which one routes your emergency calls. You can select only one provider at a time to route emergency calls.

You can set up both providers, but only one provider routes your emergency calls at a time. To choose the active provider, use the Routing section on the Emergency Calling Services page.

RedSky features, such as location tracking in the MyE911 client, internal emergency-team alerts, and RedSky reports, are available only when Salesforce is your provider. If you route emergency calls through an external provider, work with your telephony carrier to understand its emergency-calling capabilities and compliance obligations.

The system includes the agent's Salesforce User ID (a 15-character alphanumeric ID, for example, `005SB00000nZ3tM`) in the `X-Agent-ID` SIP header on every emergency call.

  
|   | Salesforce | External Provider |
| --- | --- | --- |
| Who fulfills emergency calls | Salesforce fulfills emergency calls to the Public Safety Answering Point (PSAP) through RedSky. | Salesforce routes the emergency call to your carrier's SIP trunk. Your external provider routes the call to the PSAP. |
| Location and callback number | Resolved automatically from the rep's profile. | Resolved by your external provider. |
| What you need | A Voice number lease license. To get one, contact your account executive. | A SIP trunk set up in your org. |
| Internal emergency-team alerts, rep location clients, and reports | Managed in RedSky. When a rep places an emergency call, the call is routed to the nearest PSAP or to the Emergency Call Center, and RedSky notifies your internal emergency response team. | Depend on your external provider. Work with your carrier and external provider to understand their emergency calling capabilities and compliance obligations. |

- **[Set Up Managed Emergency Calling with Salesforce](https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_compliance.htm&release=264.0.0&type=5)**  
    Meet essential compliance and safety standards, giving your service reps the ability to contact 911 emergency services directly from their workstation in any crisis. While the call is routed to either the nearest Public Safety Answering Point (PSAP) or Emergency Call Center, the system simultaneously notifies your organization's internal emergency response team for a swift and coordinated reaction.
- **[Set Up Emergency Calling with an External Provider](https://help.salesforce.com/s/articleView?id=service.afcc_sv_e911_external_provider.htm&release=264.0.0&type=5)**  
    Route emergency calls from your Bring Your Own Carrier numbers to your carrier's SIP trunk. Your external provider resolves the rep's location and callback number and routes the call to the Public Safety Answering Point (PSAP).