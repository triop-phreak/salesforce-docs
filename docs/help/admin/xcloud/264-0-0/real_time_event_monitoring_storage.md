---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cbd1ca16546bbcfadf99917319720358c71962979bda3d129da5358b168be4b
title: Real-Time Event Monitoring Data Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65d0556d447f9d1805167558baba0ea085bc4db3f7a92e30d1c01aedae20df03
description: With Real-Time Event Monitoring, you can store and query event data in Salesforce objects. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data for up to six months. A big object stores the data natively in Salesforce so you can access it for reporting and other uses. Some storage events, such as for Threat Detection, are standard Salesforce objects.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Real-Time Event Monitoring Data Storage

With Real-Time Event Monitoring, you can store and query event data in Salesforce objects. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data for up to six months. A big object stores the data natively in Salesforce so you can access it for reporting and other uses. Some storage events, such as for Threat Detection, are standard Salesforce objects.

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

## Using SOQL with Storage Events

Standard SOQL queries are supported for both types of storage events: big objects and standard objects.

**Standard SOQL**

Standard objects, such as the Threat Detection storage events, support SOQL queries on all their fields. But big objects support SOQL queries on only two fields. `EventDate` or `EventIdentifier`. You can query big objects using a subset of standard SOQL commands filtering by EventDate alone, or EventDate and EventIdentifier together.

The exception is ReportEvent, where you can filter on three fields. `EventDate`, `EventIdentifier`, and `UserId` (Beta). Valid filters for ReportEvent queries are: If you filter on EventIdentifier alone, or UserId with EventIdentifier, your query fails. You can only do a range query on the first index when you’re searching on UserId alone.

- UserId alone
- EventDate alone
- UserId with EventDate
- EventDate with EventIdentifier

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

As a beta feature, the UserId filter in ReportEvent is a preview and isn’t part of the “Services” under your Main Services Agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. This feature is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature.

## Storage Events

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Real-Time Event Monitoring big objects aren't bound by big object data storage limits.

Here are the Real-Time Event Monitoring storage events. Some event objects have storage enabled by default.

| Event Object | Standard or Big Object? | STORAGE ENABLED BY DEFAULT | Use Case | Considerations |
| --- | --- | --- | --- | --- |
| ApiEvent | Big Object | No | Store data about all API activity that occurred for particular objects during a fiscal year. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| ApiAnomalyEventStore | Standard Object | No | Store data about anomalies in how users make API calls. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| BulkApiResultEventStore | Big Object | No | Store large amount of data about Bulk API activity that occurred for particular objects during a fiscal year. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| CredentialStuffingEventStore | Standard Object | No | Store data about successful user logins during an identified credential stuffing attack. Credential stuffing refers to large-scale automated login requests using stolen user credentials. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| FileEventStore | Big Object | No | Stores file-related event data, such as when a user downloads a file. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| IdentityVerificationEvent | Big Object | No | Store data about user identity verification events in your org. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 10 years. |
| IdentityProviderEventStore | Big Object | No | Store data about problematic and successful authentication requests in the Identity Provider Event Log. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| LightningUriEvent | Big Object | No | Store data about when entities are created, accessed, updated, or deleted in Lightning Experience. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| ListViewEvent | Big Object | Yes | Store data about when users interact with a list of records, such as contacts, accounts, or custom objects. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| LoginAsEvent | Big Object | Yes | Store data about when Salesforce admins log in as another user. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| LoginEvent | Big Object | Yes | Store data about how many users tried to log in from an unknown IP address or location and who was blocked from successfully logging in. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 10 years. |
| LogoutEvent | Big Object | Yes | Store data about users who logged out successfully. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| PermissionSetEventStore | Big Object | No | Store data about permission assignment changes in permission sets and permission set groups. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| ReportAnomalyEventStore | Standard Object | No | Store data about anomalies in how users run or export reports. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| ReportEvent | Big Object | Yes | Store data about how many times a sensitive report was downloaded or viewed and by whom. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| SessionHijackingEventStore | Standard Object | No | Store data about when unauthorized users gain ownership of a Salesforce user’s session with a stolen session identifier. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |
| UriEvent | Big Object | No | Store data about when entities are created, accessed, updated, or deleted in Salesforce Classic. | Object is available only in Real-Time Event Monitoring. Data is stored for up to 6 months. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note In Developer Edition orgs, event data is only stored for one day.