---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0833e20de29af267c8c458e47cb40ae51899f520299c398ec26eb0802b5ce3c
title: Real-Time Event Monitoring Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/platform-events-objects-monitoring.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-objects-monitoring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b8e6780c0638b14168fbc865ece8d1e4b02091cb81ce3c60333e5b5de66d71d
products:
  - Salesforce Platform
---

# Real-Time Event Monitoring Objects

Check out the standard platform event and object pairs for Real-Time Event Monitoring. For most platform events used in Real-Time Event Monitoring, corresponding objects store the event data. For more information, see [Real-Time Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&type=5) in Salesforce Help.

**note:** Real-Time Event Monitoring objects sometimes contain sensitive data. Assign object permissions to Real-Time Events accordingly in profiles or permission sets.

|Platform Event|Object for Event Storage|Can Be Used in a Transaction Security Policy?|
|--------------|------------------------|---------------------------------------------|
|[ApiAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apianomalyevent.md)|[ApiAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apianomalyeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[ApiEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apieventstream.md)|[ApiEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-apievent.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[BulkApiResultEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-bulkapiresultevent.md)|[BulkApiResultEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-bulkapiresulteventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[ConcurLongRunApexErrEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-concurlongrunapexerrevent.md)|Not Available| |
|[CredentialStuffingEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-credentialstuffingevent.md)|[CredentialStuffingEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-credentialstuffingeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[FileEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-fileevent.md)|[FileEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-fileeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[GuestUserAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-guestuseranomalyevent.md)|[GuestUserAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-guestuseranomalyeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Not Available|[IdentityVerificationEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-identityverificationevent.md)| |
|Not Available|[IdentityProviderEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-identityprovidereventstore.md)| |
|[LightningUriEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-lightningurieventstream.md)|[LightningUriEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-lightningurievent.md)| |
|[ListViewEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-listvieweventstream.md)|[ListViewEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-listviewevent.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[LoginAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginanomalyevent.md)|[LoginAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginanomalyeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[LoginAsEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginaseventstream.md)|[LoginAsEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginasevent.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[LoginEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-logineventstream.md)|[LoginEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginevent.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[LogoutEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-logouteventstream.md)|[LogoutEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-logoutevent.md)| |
|[MobileEmailEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-mobileemailevent.md)|Not Available| |
|[MobileEnforcedPolicyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-mobileenforcedpolicyevent.md)|Not Available| |
|[MobileScreenshotEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-mobilescreenshotevent.md)|Not Available| |
|[MobileTelephonyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-mobiletelephonyevent.md)|Not Available| |
|[PermissionSetEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-permissionsetevent.md)|[PermissionSetEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-permissionseteventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[ReportAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-reportanomalyevent.md)|[ReportAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-reportanomalyeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[ReportEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-reporteventstream.md)|[ReportEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-reportevent.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[SessionHijackingEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-sessionhijackingevent.md)|[SessionHijackingEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-sessionhijackingeventstore.md)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|[UniversalAnomalyEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-universalanomalyevent.md)|[UniversalAnomalyEventStore](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-universalanomalyeventstore.md)| |
|[UriEventStream](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-urieventstream.md)|[UriEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-urievent.md)| |

**note:** Real-Time Event monitoring objects that were introduced as part of the beta release in API version 46.0 follow a naming convention that is no longer used in later API versions. In particular:

-   The name format of a platform event object was `ObjectNameEventStream`.
-   The name format of the corresponding big object used for storage was `ObjectNameEvent`.

New event objects introduced after API version 46.0 use the following standard platform event naming convention.

-   The name format of a platform event object is `ObjectNameEvent`.
-   The name format of the corresponding object used for storage is `ObjectNameEventStore`.

