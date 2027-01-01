---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f22d2ec2a03194e10533ce1ca75786ec453756b77b55d7ec6367080494681d4
title: Considerations for Using Event Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6471a344dd44eddcc390ca93f44bd18e3ecc47d02c8f5b7c2a222bfebf92327
description: Keep these considerations in mind as you set up and use Real-Time Event Monitoring.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Using Event Monitoring

Keep these considerations in mind as you set up and use Real-Time Event Monitoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Salesforce Classic versus Lightning Experience

Some events apply only to Salesforce Classic or Lightning Experience.

The following objects support only Salesforce Classic:

- URIEvent
- URIEventStream

The following object supports only Lightning Experience:

- LightningUriEvent
- LightingUriEventStream

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

Real-Time Event Monitoring objects sometimes contain sensitive data. Assign object permissions to Real-Time Events accordingly in profiles or permission sets.

## Transaction Security

- With Transaction Security, you can create policies using either Condition Builder or Apex code.
- Transaction Security policies support both standard and custom objects.
- The multi-factor authentication action isn’t available in the Salesforce mobile app, Lightning Experience, or via API for any events. Instead, the block action is used. For example, if a multi-factor authentication policy is triggered on a list view performed via the API, Salesforce blocks the API call.
- A value of 0 for the RowsProcessed field in an object (such as ApiEvent) indicates that a query was performed and nothing was returned. This scenario is possible if a user doesn’t have the correct permissions for a data row or the query doesn’t return results. In this case, the QueriedEntities field is empty.
- Let’s say you create both an Apex and a Condition Builder policy on the same event. You also specify the same action (Block or multi-factor authentication) for both policies. In this case, the Apex policy executes before the Condition Builder policy. The PolicyId field of the event reflects the last policy that was executed and triggered.
- You can’t use the same Apex class on policies with the same event. When you create an Apex policy using Condition Builder, the list of available Apex classes can differ based on the policies you already created.
- Let’s say you enable a transaction security policy for an event in which the action is None. As a result, when an event satisfies the policy conditions, the policy isn’t triggered. However, these event fields are still populated:
    - EvaluationTime—The time it took for the policy to be evaluated.
    - PolicyOutcome—Set to `NoAction`.
    - PolicyId—Set to `null`.

## Recommended Usage of Event Objects

Real-Time Event Monitoring objects have three primary uses: streaming data, storing data, and enforcing policies on data. But these uses don’t apply to all objects. Here’s guidance on which objects are available for each use case. For details, see [Stream and Store Event Data](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_details.htm&release=264.0.0&type=5 "Explore how you can use the objects in Real-Time Event Monitoring to stream and store event data.").

| Streaming | Storage | Policy |
| --- | --- | --- |
| ApiEventStream | ApiEvent | ApiEvent |
| LightningUriEventStream | LightningUriEvent | n/a |
| ListViewEventStream | ListViewEvent | ListViewEvent |
| LoginAsEventStream | LoginAsEvent | n/a |
| LoginEventStream | LoginEvent | LoginEvent |
| LogoutEventStream | LogoutEvent | n/a |
| ReportEventStream | ReportEvent | ReportEvent |
| UriEventStream | UriEvent | n/a |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Real-Time Event Monitoring Platform Events aren't a system of record for user activity. They're a source of truth but event notifications aren’t always available or guaranteed. For more reliable data storage, use [Real-Time Event Monitoring Storage Events](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_storage.htm&release=264.0.0&type=5 "With Real-Time Event Monitoring, you can store and query event data in Salesforce objects. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data for up to six months. A big object stores the data natively in Salesforce so you can access it for reporting and other uses. Some storage events, such as for Threat Detection, are standard Salesforce objects.").