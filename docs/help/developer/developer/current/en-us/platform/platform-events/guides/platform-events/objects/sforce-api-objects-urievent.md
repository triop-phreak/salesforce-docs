---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f2697b47839ff017bf389f5b289bd8c680da1e62438ff6e609bda8f61cfe7df
title: UriEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-urievent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-urievent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d80e9fcf6c133e20ad20419dea811cd82929cd1110f216d6d339bef3d3365468
products:
  - Salesforce Platform
---

# UriEvent

Detects when a user creates, accesses, updates, or deletes a record in Salesforce Classic only. Doesn't detect record operations done through a Visualforce page or Visualforce page views. UriEvent and is a big object that stores the event data of UriEventStream. This object is available in API version 46.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules

Accessing this object requires either the Salesforce Shield or Salesforce Event Monitoring add-on subscription and the View Real-Time Event Monitoring Data user permission.

**note:** UriEvent doesn’t track Setup events.

**See Also**  


-   [LightningUriEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-lightningurievent.md)
-   [*Big Objects Implementation Guide*](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/big_object.htm)

## Fields

### `EventDate`

**Type:** dateTime

**Properties:** Filter. Sort

**Description:** The time when the specified URI event was captured (after query execution takes place). For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### `EventIdentifier`

**Type:** string

**Properties:** Filter, Sort

**Description:** The unique ID of the event. For example, `0a4779b0-0da1-4619-a373-0a36991dff90`.

### `LoginKey`

**Type:** string

**Properties:** Nillable

**Description:** The string that ties together all events in a given user's login session. The session starts with a login event and ends with either a logout event or the user session expiring. For example, `8gHOMQu+xvjCmRUt`.

### `Message`

**Type:** string

**Properties:** Nillable

**Description:** The failure message if the operation being performed on the entity failed (`OperationStatus`=FAILURE).

### `Name`

**Type:** string

**Properties:** Nillable

**Description:** The value of the record being viewed/edited.

### `Operation`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The operation being performed on the entity. For example, `Read, Create, Update`. or `Delete`. Create and update operations are captured in pairs; that is, expect two event records for each operation. The first record represents the start of the operation, and the second record represents whether the operation was successful or not. If there isn’t a second event recorded for a create or update operation, then the user canceled the operation, or the operation failed with client-side validation (for example, when a required field is empty).

### `OperationStatus`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Whether the operation performed on the entity (such as create) succeeded or failed. When the operation starts, the value is always INITIATED. Possible values are:

-   `Failure`—The operation failed.
-   `Initiated`—The operation started.
-   `Success`—The operation succeeded.

**note:** Create and update operations can generate an extra `OperationStatus`=`Initiated` event after an operation fails. Ignore this extra record.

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

**Description:** The ID of the record being viewed or edited. For example, `001RM000003cjx6YAA`.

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

### `SessionKey`

**Type:** string

**Properties:** Nillable

**Description:** The user’s unique session ID. Use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### `SessionLevel`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Session-level security controls user access to features that support it, such as connected apps and reporting. Possible values are:

-   `HIGH_ASSURANCE`—A high assurance session was used for resource access. For example, when the user tries to access a resource such as a connected app, report, or dashboard that requires a high-assurance session level.
-   `LOW`—The user’s security level for the current session meets the lowest requirements.
-   `STANDARD`—The user’s security level for the current session meets the Standard requirements set in the org’s Session Security Levels.

**note:** This low level is not available, nor used, in the Salesforce UI. User sessions through the UI are either standard or high assurance. You can set this level using the API, but users assigned this level will experience unpredictable and reduced functionality in their Salesforce org.

### `SourceIp`

**Type:** string

**Properties:** Nillable

**Description:** The source IP address of the client logging in. For example, `126.7.4.2`.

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
-   `CspLitePortal`—CSP Lite Portal license. Users whose access is limited because they are organization customers and access the application through a customer portal or Experience Cloud site.
-   `CustomerSuccess`—Customer Success license. Users whose access is limited because they are organization customers and access the application through a customer portal.
-   `Guest`
-   `PowerCustomerSuccess`—Power Customer Success license. Users whose access is limited because they are organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
-   `PowerPartner`—Power Partner license. Users whose access is limited because they are partners and typically access the application through a partner portal or site.
-   `SelfService`
-   `Standard`—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses.

## Standard SOQL Usage

UriEvent allows filtering over two fields: `EventDate` and `EventIdentifier`. The only supported SOQL functions on the UriEvent object are `WHERE`, `ORDER BY`, and `LIMIT`. In the `WHERE` clause, you can only use comparison operators (\<, >, \<=, and >=). The != operator isn’t supported. In the `ORDER BY` clause, you can only use EventDate `DESC`. Ascending order isn’t supported with EventDate, and EventIdentifier sorting isn’t supported.

**note:** Date functions such as `convertTimeZone()` aren’t supported—for example, `SELECT CALENDAR_YEAR(EventDate), Count(Id) FROM UriEvent GROUP BY CALENDAR_YEAR(EventDate)` returns an error. You can use date literals in your queries and some date/time functions like `TODAY()`, `YESTERDAY()`, and `LAST_n_DAYS:1`. However, these functions use comparison operators behind the scenes. Therefore you can only use them in the final expression in the `WHERE` clause.

The following list provides some examples of valid queries:

-   **Unfiltered**

    -   **Valid**—Contains no `WHERE` clause, so no special rules apply.

        ```soql
        SELECT EntityType, UserName, UserType
        FROM UriEvent 
        ```

-   **Filtered on `EventDate`**—you can filter solely on `EventDate`, but single filters on other fields fail. You can also use a comparison operator in this query type.

    -   **Valid**—you can filter solely on `EventDate`, but single filters on other fields fail. You can also use a comparison operator in this query type.

        ```soql
        SELECT EntityType, UserName, UserType
        FROM UriEvent 
        WHERE EventDate>=2014-11-27T14:54:16.000Z
        ```


