---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f59375883bb437646951013ebf5285245386fccfde4f6abbd99221521ea9441d
title: UiTelemetryNavTmEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-uitelemetrynavtmeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-uitelemetrynavtmeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39add28e25671c6ae2688e509702a1f56bf6d333c50e1731bafff1c298aaf28c
products:
  - Salesforce Platform
---
# UiTelemetryNavTmEventLog

UI Telemetry Navigation Timing events capture network performance metrics related to page navigation. The event extends from the UI Telemetry Resource Timing Event and includes requests initiated with either the [Fetch API](https://fetch.spec.whatwg.org/) or the [XMLHttpRequest API](https://xhr.spec.whatwg.org/).

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

**note:** Event Monitoring logs are a source of truth but are not durable. Data loss can occur during Salesforce site switches, instance refreshes, or unplanned outages. For more information, see [ Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AppName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the application that the user accessed.

### BrowserName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the browser that the user accessed.

### BrowserVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version of the browser that the user accessed in `major.minor version` format. Some browsers don’t provide a minor version.

### ClientGeolocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The geolocation of the client in the form of `<Country>/<State|Province>`.

### ClientIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP, such as a login from AppExchange, is shown as `Salesforce.com IP`.

### ConnectEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser establishes a connection to a server so that it can retrieve a resource.

To calculate the Transport Control Protocol (TCP) handshake time, subtract the `CONNECT_START` time from the `CONNECT_END` time.

### ConnectStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds after the browser completes the Domain Name System (DNS) lookup and begins connecting to a server so that it can retrieve a resource.

To calculate the Transport Control Protocol (TCP) handshake time, subtract the `CONNECT_START` time from the `CONNECT_END` time.

### ConnectionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of connection.

### DecodedBodySize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The size in octets of the HTTP message body after the removal of any applied content encoding.

### DeviceModel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the device model.

### DevicePlatform

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of application experience in `name:experience:form` format.

### DeviceSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the user’s session based on page load time. When the user reloads a page, a new session is started.

### DomComplete

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `readyState` property is set to `complete`. Indicates that the page and its subresources have finished loading.

### DomContentLoadedEventEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `DOMContentLoaded` event handler completes.

To calculate the processing time for the `DOMContentLoaded` event handler, subtract the `DOM_CONTENT_LOADED_EVENT_START` time from the `DOM_CONTENT_LOADED_EVENT_END` time.

### DomContentLoadedEventStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `DOMContentLoaded` event handler starts.

To calculate the processing time for the `DOMContentLoaded` event handler, subtract the `DOM_CONTENT_LOADED_EVENT_START` time from the `DOM_CONTENT_LOADED_EVENT_END` time.

### DomInteractive

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `readyState` is set to `interactive`. Indicates that the page has finished loading, but subresources, such as images and scripts, are still loading.

### DomainLookupEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser completes a DNS lookup for a resource.

To calculate the DNS lookup time, subtract the `DOMAIN_LOOKUP_START` time from the `DOMAIN_LOOKUP_END` time.

### DomainLookupStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser starts a DNS lookup for a resource.

To calculate the DNS lookup time, subtract the `DOMAIN_LOOKUP_START` time from the `DOMAIN_LOOKUP_END` time.

### Duration

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total duration in milliseconds of the event from the `START_TIME` to the `LOAD_EVENT_END` time.

### EncodedBodySize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The size in octets of the HTTP message body before the removal of any applied content encoding.

### FetchStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser starts to fetch a resource from the server, not including redirects. Occurs before the DNS lookup and the connection to the server is established.

To calculate the total time used to fetch a resource without redirects, subtract the `FETCH_START` time from the `RESPONSE_END` time.

### FirstInterimResponseStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser receives the first byte of the interim 1xx response from the server.

To calculate the time from when the browser sends a request to when it starts to receive an interim response, subtract the `REQUEST_START` time from the `FIRST_INTERIM_RESPONSE_START` time.

### InitiatorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The HTML element that initiates the resource load.

### LoadEventEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `load` event handler completes.

To calculate the processing time for the `load` event handler, subtract the `LOAD_EVENT_START` time from the `LOAD_EVENT_END` time.

### LoadEventStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `load` event handler begins.

To calculate the processing time for the `load` event handler, subtract the `LOAD_EVENT_START` time from the `LOAD_EVENT_END` time.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### MobileSdkAppType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The mobile application type.

### MobileSdkVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Mobile SDK version number.

### NavigationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of navigation timing data.

### NextHopProtocol

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Application-Layer Protocol Negotiation (ALPN) Protocol ID that fetches the resource.

### OperatingSystemName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating system name, derived from `USER_AGENT`.

### OperatingSystemVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating system version, derived from `USER_AGENT`.

### PageContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the component hosting the main content of the page.

### PageObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique object identifier of the event.

### PageObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The object type of the event.

### PageUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The relative URL of the top-level Lightning Experience page that the user opened. The page can contain one or more Lightning components. Multiple record IDs can be associated with `PAGE_URL`.

### RedirectCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of redirects since the last non-redirect navigation in the current browsing context.

### RedirectEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser receives the last byte of the response of the final redirect.

To calculate the total redirection time, subtract the `REDIRECT_START` time from the `REDIRECT_END` time.

### RedirectStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser starts to fetch a resource that initiates a redirect.

To calculate the total redirection time, subtract the `REDIRECT_START` time from the `REDIRECT_END` time.

### RenderBlockingStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status that indicates whether the resource can block or delay the browser from rendering page content.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.

### RequestStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser starts to request the resource from the server.

To calculate the total request time, subtract the `REQUEST_START` time from the `RESPONSE_START` time.

### ResponseEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser receives the resource’s last byte or when the transport connection closes, whichever comes first.

To calculate the total time used to fetch a resource without redirects, subtract the `FETCH_START` time from the `RESPONSE_END` time.

### ResponseStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser receives the first byte of the response from the server.

To calculate the total request time, subtract the `REQUEST_START` time from the `RESPONSE_START` time.

### ResponseStatus

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The HTTP response status code.

### SdkAppVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The mobile SDK application version.

### SecureConnectionStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser begins the handshake process that secures the connection.

### ServerRequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The request ID for the server request that’s used to find associated server logs.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all events in Lightning Experience within a session. When the user logs out and logs in again, a new session starts.

### StartTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the browser starts to fetch the resource, including redirects.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### TransferSize

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The size in octets of the resource, including the response header and the response payload body.

### UiEventElapsedTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The difference in milliseconds between when the event is logged and when the browser tab is opened.

### UiEventTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time at which this event occurs, measured in milliseconds.

### UiRootActivityIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the root activity when the event occurs.

### UiThreadResponseDelay

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds from when the browser receives the response to when it executes the callback. This delay occurs if the main Javascript thread is busy when the response is received.

### UnloadEventEnd

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `unload` event handler completes.

To calculate the processing time for the `unload` event handler, subtract the `UNLOAD_EVENT_START` time from the `UNLOAD_EVENT_END` time.

### UnloadEventStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time in milliseconds when the page’s `unload` event handler starts.

To calculate the processing time for the `unload` event handler, subtract the `UNLOAD_EVENT_START` time from the `UNLOAD_EVENT_END` time.

### Url

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL of the request.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user accessing Salesforce services through the UI or API.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license of the user accessing Salesforce services through the UI or API.

### WorkerStart

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** If a service worker is installed, the time in milliseconds when the active service worker receives the `fetch` event.

To measure the service worker processing time, subtract the `WORKER_START` time from the `FETCH_START` time.

