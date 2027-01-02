---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e1f7a0771b40e52d509eb0ef527a06ded05d0a5d7ba7d9e673db49f639a0656
title: LightningUriEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-lightningurievent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-lightningurievent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eb58029ac5534b71f9445b572c2c2943cb75a943f82824efa7aa257be1f0aa8
products:
  - Salesforce Platform
---

# LightningUriEvent

Detects when a user creates, accesses, updates, or deletes a record in Lightning Experience only. LightningUriEvent is a big object that stores the event data of LightningUriEventStream. This object is available in API version 46.0 and later.

**note:** Event Monitoring logs are a source of truth but are not durable. Data loss can occur during Salesforce site switches, instance refreshes, or unplanned outages. For more information, see [ Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules

Accessing this object requires either the Salesforce Shield or Salesforce Event Monitoring add-on subscription and the View Real-Time Event Monitoring Data user permission.

**note:** LightningUriEvent doesn’t track Setup events. If the user navigates away from the page while creating, accessing, updating, or deleting a record, the event will not capture the operation.

The browser sends Lightning URI events, including inline record changes, to the server in batches. Batches are generally sent when the user navigates around the page and when the page closes or refreshes. The event’s timestamp reflects the time that the server receives the batch, not the time that the user changes records on the client side. This batch upload behavior is subject to change, so we don’t recommend relying on certain actions to upload batches to the server.

**See Also**  


-   [UriEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-urievent.md)
-   [*Big Objects Implementation Guide*](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/big_object.htm)

## Fields

### `AppName`

**Type:** string

**Properties:** Nillable

**Description:** The name of the application that the user accessed.

### `ConnectionType`

**Type:** string

**Properties:** Nillable

**Description:** The type of connection.

**Possible values:**

-   `CDMA1x`
-   `CDMA`
-   `EDGE`
-   `EVDO0`
-   `EVDOA`
-   `EVDOB`
-   `GPRS`
-   `HRPD`
-   `HSDPA`
-   `HSUPA`
-   `LTE`
-   `WIFI`

### `DeviceId`

**Type:** string

**Properties:** Nillable

**Description:** The unique identifier used to identify a device when tracking events. `DEVICE_ID` is a generated value that’s created when the mobile app is initially run after installation.

### `DeviceModel`

**Type:** string

**Properties:** Nillable

**Description:** The name of the device model.

### `DevicePlatform`

**Type:** string

**Properties:** Nillable

**Description:** The type of application experience in `name:experience:form` format.

**Possible values:** NameValues are `APP_BUILDER`, `CUSTOM`, `S1`, or `SFX`.ExperienceValues are `BROWSER` or `HYBRID`.FormValues are `DESKTOP`, `PHONE`, or `TABLET`.

### `DeviceSessionId`

**Type:** string

**Properties:** Nillable

**Description:** The unique identifier of the user’s session based on page load time. When the user reloads a page, a new session is started.

### `Duration`

**Type:** double

**Properties:** Nillable

**Description:** The duration in milliseconds since the page start time.

### `EffectivePageTime`

**Type:** double

**Properties:** Nillable

**Description:** Indicates how many milliseconds it took for the page to load before a user could interact with the page’s functionality. Multiple factors can affect effective page time, such as network speed, hardware performance, or page complexity.

### `EffectivePageTimeDeviationErrorType`

**Type:** string

**Properties:** Nillable

**Description:** Indicates the origin of an error. This field is populated when EffectivePageTimeDeviationReason contains the `PageHasError` value. This field is available in API version 58.0 and later.

**Possible values:**

-   `Custom`—An error originating from the customer's system or network.
-   `System`—An error originating in Salesforce.

### `EffectivePageTimeDeviationReason`

**Type:** string

**Properties:** Nillable

**Description:** The reason for deviation in page loading time. This field is available in API version 58.0 and later.

**Possible values:**

-   `PageInDom`—The page was loaded from a cache.
-   `PageHasError`—An undefined page loading error occurred.
-   `PageNotLoaded`—If a customer navigates away from a page while loading processes are in progress, the page doesn't finish loading.
-   `PreviousPageNotLoaded`—When navigating to a new page, and the previous page hasn't completed loading, the next page is considered to have a deviation. Incomplete loading processes on a previous page can affect how the next page loads.
-   `InteractionsBeforePageLoaded`—A user interacts with a page element before the page is fully loaded.
-   `PageInBackgroundBeforeLoaded`—A background loading process runs on a page. Background processes can run when users don't interact with a page, such as when they navigate to another browser tab.

### `EventDate`

**Type:** dateTime

**Properties:** Nillable

**Description:** The time when the specified URI event was captured (after query execution takes place). For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### `EventIdentifier`

**Type:** string

**Properties:** Filter, Sort

**Description:** The unique ID of the event. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`.

### `HasEffectivePageTimeDeviation`

**Type:** boolean

**Description:** When a deviation is detected, `EffectivePageTimeDeviation` records `true`. The default value is `false`.

### `LoginKey`

**Type:** string

**Properties:** Nillable

**Description:** The string that ties together all events in a given user's login session. The session starts with a login event and ends with either a logout event or the user session expiring. For example, `8gHOMQu+xvjCmRUt`.

### `Operation`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The operation being performed on the entity. For example, `Read, Create, Update`, or `Delete`. Create and update operations are captured in pairs; that is, expect two event records for each operation. The first record represents the start of the operation, and the second record represents whether the operation was successful or not. If there isn’t a second event recorded for a create or update operation, the user canceled the operation or the operation failed with client-side validation. For example, when a required field is empty.

### `OsName`

**Type:** string

**Properties:** Nillable

**Description:** The operating system name.

### `OsVersion`

**Type:** string

**Properties:** Nillable

**Description:** The operating system version.

### `PageStartTime`

**Type:** dateTime

**Properties:** Nillable

**Description:** The time when the page was initially loaded, measured in milliseconds.

**Example:** `1471564788642`

### `PageUrl`

**Type:** url

**Properties:** Nillable

**Description:** Relative URL of the top-level Lightning Experience or Salesforce mobile app page that the user opened. The page can contain one or more Lightning components. Multiple record IDs can be associated with `PageUrl`.

**Example:** `/sObject/0064100000JXITSAA5/view`

### `PreviousPageAppName`

**Type:** string

**Properties:** Nillable

**Description:** The internal name of the previous application that the user accessed from the App Launcher.

### `PreviousPageEntityId`

**Type:** reference

**Properties:** Nillable

**Description:** The unique previous page entity identifier of the event.

### `PreviousPageEntityType`

**Type:** string

**Properties:** Nillable

**Description:** The previous page entity type of the event.

### `PreviousPageUrl`

**Type:** url

**Properties:** Nillable

**Description:** The relative URL of the previous Lightning Experience or Salesforce mobile app page that the user opened.

**Example:** `/sObject/006410000`

### `ProfileId`

**Type:** reference

**Properties:** Nillable

**Description:** This is a relationship field.

**Relationship Name:** Profile

**Refers To:** Profile

### `QueriedEntities`

**Type:** string

**Properties:** Nillable

**Description:** The API name of the objects referenced by the URI.

### `RecordId`

**Type:** reference

**Properties:** Nillable

**Description:** The id of the record being viewed or edited. For example, `001RM000003cjx6YAA`.

### `RelatedEventIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Represents the EventIdentifier of the related event.

### `RoleId`

**Type:** reference

**Properties:** Nillable

**Description:** This is a relationship field.

**Relationship Name:** Role

**Refers To:** UserRole

### `SdkAppType`

**Type:** string

**Properties:** Nillable

**Description:** The mobile SDK application type.

**Possible values:**

-   `HYBRID`
-   `HYBRIDLOCAL`
-   `HYBRIDREMOTE`
-   `NATIVE`
-   `REACTNATIVE`

### `SdkAppVersion`

**Type:** string

**Properties:** Nillable

**Description:** The version of the mobile SDK the application uses.

### `SdkVersion`

**Type:** string

**Properties:** Nillable

**Description:** The mobile SDK application version number.

**Example:** `5.0`

### `SessionKey`

**Type:** string

**Properties:** Nillable

**Description:** The user’s unique session ID. Use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### `SessionLevel`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Session-level security controls user access to features that support it, such as connected apps and reporting. Possible values are:

-   `HIGH_ASSURANCE`—A high assurance session was used for resource access. For example, when the user tries to access a resource such as a connected app, report, or dashboard that requires a high-assurance session level.
-   `LOW`—The user’s security level for the current session meets the lowest requirements. This low level isn’t available, or used, in the Salesforce UI. User sessions through the UI are either standard or high assurance. You can set this level using the API, but users assigned this level experience unpredictable and reduced functionality.
-   `STANDARD`—The user’s security level for the current session meets the Standard requirements set in the org’s Session Security Levels.

### `SourceIp`

**Type:** string

**Properties:** Nillable

**Description:** The source IP address of the client logging in. For example, `126.7.4.2`.

### `UserAgent`

**Type:** string

**Properties:** Nillable

**Description:** The type of client used to make the request (for example, the browser, application, or API) as a string. This field is available in API version 58.0 and later.

### `UserId`

**Type:** reference

**Properties:** Nillable

**Description:** The user’s unique ID. For example, `005RM000001ctYJYAY`.

### `Username`

**Type:** string

**Properties:** Nillable

**Description:** The username in the format of `user@company.com` at the time the event was created.

### `UserType`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The category of user license. Each `UserType` is associated with one or more UserLicense records. Each UserLicense is associated with one or more profiles. Valid values are:

-   `CsnOnly`—Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
-   `CspLitePortal`—CSP Lite Portal license. Users whose access is limited because they’re organization customers, and they access the application through a customer portal or Experience Cloud site.
-   `CustomerSuccess`—Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal.
-   `Guest`
-   `PowerCustomerSuccess`—Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
-   `PowerPartner`—Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
-   `SelfService`
-   `Standard`—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses.

## Standard SOQL Usage

LightningUriEvent allows filtering over two fields: `EventDate` and `EventIdentifier`. The only supported SOQL functions on the LightningUriEvent object are `WHERE`, `ORDER BY`, and `LIMIT`. In the `WHERE` clause, you can only use comparison operators (\<, >, \<=, and >=). The != operator isn’t supported. In the `ORDER BY` clause, you can only use EventDate `DESC`. Ascending order isn’t supported with EventDate, and EventIdentifier sorting isn’t supported.

**note:** Date functions such as `convertTimeZone()` aren’t supported—for example, `SELECT CALENDAR_YEAR(EventDate), Count(Id) FROM UriEvent GROUP BY CALENDAR_YEAR(EventDate)` returns an error. You can use date literals in your queries and some date/time functions like `TODAY()`, `YESTERDAY()`, and `LAST_n_DAYS:1`. However, these functions use comparison operators behind the scenes. Therefore you can only use them in the final expression in the `WHERE` clause.

The following list provides some examples of valid queries:

-   **Unfiltered**

    -   **Valid**—Contains no `WHERE` clause, so no special rules apply.

        ```soql
        SELECT EntityType, UserName, UserType
        FROM LightningUriEvent 
        ```

-   **Filtered on `EventDate`**—you can filter solely on `EventDate`, but single filters on other fields fail. You can also use a comparison operator in this query type.

    -   **Valid**—you can filter solely on `EventDate`, but single filters on other fields fail. You can also use a comparison operator in this query type.

        ```soql
        SELECT EntityType, UserName, UserType
        FROM LightningUriEvent 
        WHERE EventDate>=2014-11-27T14:54:16.000Z
        ```


