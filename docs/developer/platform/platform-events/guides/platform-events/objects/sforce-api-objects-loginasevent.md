---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 326135d85be1cb34bdf96cb6925d6c868b6f1fdc61cf5345fb4d7392c789900a
title: LoginAsEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-loginasevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-loginasevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d73a926432efba84b3295b5ebaf3244b8866cb6def18b7864ca67aa9072de1cd
products:
  - Salesforce Platform
---

# LoginAsEvent

LoginAsEvent tracks when an admin logs in as another user in your org. In Real-Time Event Monitoring, it captures events for org admins and Experience Cloud sites only. LoginAsEvent is a big object that stores the event data of LoginAsEventStream. This object is available in API version 46.0 and later.

## Supported Calls

describeSObjects(), `query()`

## Special Access Rules

Accessing this object requires either the Salesforce Shield or Salesforce Event Monitoring add-on subscription and the View Real-Time Event Monitoring Data user permission.

A Transaction Security policy for the LoginAs event type only monitors and responds to actions where a Salesforce administrator logs in as an internal, standard user. It does not support monitoring LoginAs actions that originate from an Experience Cloud site.

**See Also**  


-   [*Big Objects Implementation Guide*](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/big_object.htm)

## Fields

### `Application`

**Type:** string

**Properties:** Nillable

**Description:** The application name in English. For example, Salesforce Internal Application, or Microsoft SOAP Toolkit.

### `Browser`

**Type:** string

**Properties:** Nillable

**Description:** The browser name and version if known. Possible values for the browser name are:Values are Chrome, Firefox, Safari, or Unknown. For example, “Chrome 77”.

### `DelegatedOrganizationId`

**Type:** string

**Properties:** Nillable

**Description:** Organization Id of the admin who performs logs in as another user. For example, 00Dxx0000001gEH

### `DelegatedUsername`

**Type:** string

**Properties:** Nillable

**Description:** Username of the admin who logs in as another user. For example, `admin@company.com`

### `EvaluationTime`

**Type:** double

**Properties:** Nillable

**Description:** The amount of time it took to evaluate the transaction security policy, in milliseconds. This field isn’t populated until all transaction security policies are processed for the real-time event.

### `EventDate`

**Type:** dateTime

**Properties:** Filter, Sort

**Description:** The time and date of the event. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### `EventIdentifier`

**Type:** string

**Properties:** Filter, Sort

**Description:** The unique identifier for each record in LoginAsEvent. Use this field as the primary key in your queries.

### `LoginAccessChangeExpDate`

**Type:** dateTime

**Properties:** Nillable

**Description:** Expiration date for the change in login access.

### `LoginAccessChangeGranteeName`

**Type:** string

**Properties:** Nillable

**Description:** Name of the entity affected by the access changes.

### `LoginAccessChangeGranteeType`

**Type:** string

**Properties:** Nillable

**Description:** The type of entity affected by the access changes.

### `LoginAsCategory`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Represents how the user logs in as another user. Possible values are:

-   OrgAdmin—An administrator logs in to Salesforce as an individual user. Depending on your org settings, the individual user grants login access to the administrator.
-   Community—A user who has been granted access to a Salesforce Experience Cloud site logs in.

### `LoginHistoryId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID from the LoginHistory entity associated with this login event. Tracks a user session so you can correlate user activity with a particular login instance. For example, 0Yaxx0000000019.

### `LoginKey`

**Type:** string

**Properties:** Nillable

**Description:** The string that ties together all events in a given user's login session. The session starts with a login event and ends with either a logout event or the user session expiring. For example, 8gHOMQu+xvjCmRUt.

### `LoginType`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The event’s type of login. For example, “Application.”

### `Platform`

**Type:** string

**Properties:** Nillable

**Description:** The platform name and version that are used during the login event. If no platform name is available, “Unknown” is returned. Platform names are in English. For example, “Mac OSX”.

### `PolicyId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the transaction security policy associated with this event. For example, 0NIB000000000KOOAY. This field isn’t populated until all transaction security policies are processed for the real-time event.

### `PolicyOutcome`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The result of the transaction policy. Possible values are:

-   `Block`—The user was blocked from performing the operation that triggered the policy.
-   `Error`—The policy caused an undefined error when it executed.
-   `ExemptNoAction`—The user is exempt from transaction security policies, so the policy didn’t trigger.
-   `FailedInvalidPassword`—The user entered an invalid password.
-   `FailedPasswordLockout`—The user entered an invalid password too many times.
-   `MeteringBlock`—The policy took longer than 3 seconds to process, so the user was blocked from performing the operation.
-   `MeteringNoAction`—The policy took longer than 3 seconds to process, but the user isn't blocked from performing the operation.
-   `NoAction`—The policy didn't trigger.
-   `Notified`—A notification was sent to the recipient.
-   `TwoFAAutomatedSuccess`—Salesforce Authenticator approved the request for access because the request came from a trusted location. After users enable location services in Salesforce Authenticator, they can designate trusted locations. When a user trusts a location for a particular activity, such as logging in from a recognized device, that activity is approved from the trusted location for as long as the location is trusted.
-   `TwoFADenied`—The user denied the approval request in the authenticator app, such as Salesforce Authenticator.
-   `TwoFAFailedGeneralError`—An error caused by something other than an invalid verification code, too many verification attempts, or authenticator app connectivity.
-   `TwoFAFailedInvalidCode`—The user provided an invalid verification code.
-   `TwoFAFailedTooManyAttempts`—The user attempted to verify identity too many times. For example, the user entered an invalid verification code repeatedly.
-   `TwoFAInitiated`—Salesforce initiated identity verification but hasn’t yet challenged the user.
-   `TwoFAInProgress`—Salesforce challenged the user to verify identity and is waiting for the user to respond or for Salesforce Authenticator to send an automated response.
-   `TwoFANoAction`—The policy specifies multi-factor authentication (formerly called two-factor authentication) as an action, but the user is already in a high-assurance session.
-   `TwoFARecoverableError`—Salesforce can’t reach the authenticator app to verify identity, but will retry.
-   `TwoFAReportedDenied`—The user denied the approval request in the authenticator app, such as Salesforce Authenticator, and also flagged the approval request to report to an administrator.
-   `TwoFASucceeded`—The user’s identity was verified.

This field isn’t populated until all transaction security policies are processed for the real-time event.

### `ProfileId`

**Type:** reference

**Properties:** Nillable

**Description:** This is a relationship field.

**Relationship Name:** Profile

**Refers To:** Profile

### `RoleId`

**Type:** reference

**Properties:** Nillable

**Description:** This is a relationship field.

**Relationship Name:** Role

**Refers To:** UserRole

### `SessionKey`

**Type:** string

**Properties:** Nillable

**Description:** The user’s unique session ID. Use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started. For LoginAsEvent, this field is usually null because the event is captured before a session is created.

### `SessionLevel`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Session-level security controls user access to features that support it, such as connected apps and reporting. Possible values are:

-   HIGH_ASSURANCE - A high assurance session was used for resource access. For example, when the user tries to access a resource such as a connected app, report, or dashboard that requires a high-assurance session level.
-   LOW - The user’s security level for the current session meets the lowest requirements.
-   STANDARD - The user’s security level for the current session meets the Standard requirements set in the current organization Session Security Levels.

**note:** This low level is available, nor used, in the Salesforce UI. User sessions through the UI are either standard or high assurance. You can set this level using the API, but users assigned this level experience unpredictable and reduced functionality in their Salesforce org.

### `SourceIp`

**Type:** string

**Properties:** Nillable

**Description:** The source IP address of the client logging in. For example, 126.7.4.2.

### `TargetUrl`

**Type:** string

**Properties:** Nillable

**Description:** The URL redirected to after logging in as another user succeeds.

### `UserId`

**Type:** reference

**Properties:** Nillable

**Description:** Unique ID that identifies the user who is being logged in as by the admin. For example, `005000000000123`.

### `UserType`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** The category of user license of the user who is being logged in as by the admin. Each `UserType` is associated with one or more UserLicense records. Each UserLicense is associated with one or more profiles. Valid values are:

-   `CsnOnly`—Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
-   `CspLitePortal`—CSP Lite Portal license. Users whose access is limited because they’re organization customers and access the application through a customer portal or an Experience Cloud site.
-   `CustomerSuccess`—Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal.
-   `Guest`—Users whose access is limited so that your customers can view and interact with your site without logging in.
-   `PowerCustomerSuccess`—Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
-   `PowerPartner`—Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
-   `SelfService`—Users whose access is limited because they’re organization customers and access the application through a self-service portal.
-   `Standard`—Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses, and admins for this org.

### `Username`

**Type:** string

**Properties:** Nillable

**Description:** Username of the user who is being logged in as by the admin, in the format of `someuser@company.com`.

## Standard SOQL Usage

Currently, the only supported SOQL function on LoginAsEvent is `WHERE`, and you can only use comparison operators (=, \<, >, \<=, and >=) on the final expression in a `WHERE` clause. The != operator isn’t supported.

**note:** Date functions such as `convertTimezone()` aren’t supported. For example, `SELECT CALENDAR_YEAR(EventDate), Count(EventIdentifier) FROM LoginAsEvent GROUP BY CALENDAR_YEAR(EventDate)` returns an error. You can use date literals in your queries and some date and date/time functions like `TODAY`, `YESTERDAY`, and `LAST_n_DAYS:1`. However, these functions use comparison operators behind the scenes. This means you can only use them in the final expression of a `WHERE` clause.

LoginAsEvent allows filtering over two ordered fields: `EventDate` and `EventIdentifier`. There’s a catch here; your query doesn’t work unless you use the correct order and combination of these fields. The following list provides some examples of valid and invalid queries:

-   **Unfiltered**

    -   **Valid**—Contains no `WHERE` clause, so no special rules apply.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        ```

-   **Filtered on `EventDate`**

    -   **Valid**—You can filter solely on `EventDate`, but single filters on other fields fail. You can also use a comparison operator in this query type.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        WHERE EventDate<=2014-11-27T14:54:16.000Z
        ```

    -   **Valid**—You can filter on `EventDate` using date literals.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        WHERE EventDate<=TODAY
        ```

-   **Filtered on `EventDate` and `EventIdentifier`**

    -   **Valid**—Successful queries on LoginAsEvent filter over both fields.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        WHERE EventDate=2014-11-27T14:54:16.000Z and EventIdentifier='f0b28782-1ec2-424c-8d37-8f783e0a3754'
        ```

    -   **Invalid**—Queries on LoginAsEvent with `EventDate` and standard date literals.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        WHERE EventDate=TODAY and EventIdentifier='f0b28782-1ec2-424c-8d37-8f783e0a3754'
        
        ```

    -   **Invalid**—Filtering only on `EventDate` with \<= or \>= operator and `EventIdentifier` field isn’t supported.

        ```soql
        SELECT Application, Browser, EventDate, EventIdentifier, LoginHistoryId, UserId
        FROM LoginAsEvent
        WHERE EventDate<=2014-11-27T14:54:16.000Z and EventIdentifier='f0b28782-1ec2-424c-8d37-8f783e0a3754'
        ```


