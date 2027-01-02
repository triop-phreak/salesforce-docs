---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd7c32b6d7958b4a4e6a7886969b06cc4c3515afc61f5b639cc003f53661f91d
title: FieldServiceOrgSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-fieldserviceorgsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldserviceorgsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceb51c63ab9944f57c6f97e1dff320e797229ef11eb028483c752d6e565813ff
products:
  - Salesforce Platform
---
# FieldServiceOrgSettings

Represents the org settings for Field Service, such as Appointment Assistant settings.

## Version

Introduced in API version 44.0.

This object is available in API version 51.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To see this object, Field Service must be enabled. For specified fields in the table, Appointment Assistant must also be enabled.

## Fields

### AdsPollingIntervalSec

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### ApptAssistantExpiration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The expiry time in minutes of when the customer stops seeing the mobile worker’s location. Appointment Assistant must also be enabled to see this field.

### ApptAssistantInfoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The page URL that enables Appointment Assistant. Appointment Assistant must also be enabled to see this field.

### ApptAssistantRadiusUnit

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 51.0
- **Description:** The unit of the radius of the service appointment that prompts the Last Mile event for Appointment Assistant. Appointment Assistant must also be enabled to see this field.
- **Possible values:**
  - **Kilometer** — Kilometer
  - **Meter** — Meter
  - **Mile** — Mile
  - **Yard** — Yard

### ApptAssistantRadiusValue

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The radius of the service appointment that prompts the Last Mile event for Appointment Assistant. Appointment Assistant must also be enabled to see this field.

### ApptAssistantStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The value that prompts the En Route event for Appointment Assistant. Appointment Assistant must also be enabled to see this field.

The default value is 'None'.
- **Possible values:**
  - **Canceled** — Canceled
  - **Cannot Complete** — Cannot Complete
  - **Checked In** — Checked In
  - **Completed** — Completed
  - **Dispatched** — Dispatched
  - **In Progress** — In Progress
  - **None** — None
  - **Scheduled** — Scheduled
  - **TestSharing** — TestSharing

### CanPopulateGoogleAddress

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Allows desktop and mobile to send geolocation and map data to Google and Apple.

The default value is `true`.
- **Default value:** true

### CanSendAppCenterCrashReports

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Allows Salesforce to send crash reports to Microsoft App Center.

The default value is `true`.
- **Default value:** true

### CanStoreMobileAnalytics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Allows third parties to store mobile analytics.

The default value is `true`.
- **Default value:** true

### CanceledDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### CannotCompleteDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### CompletedDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### DeepLinkPublicSecurityKey

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 53.0

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### DispatchedDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### DoesAvlCalcInclOvertime

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 59.0
- **Description:** Specifies whether overtime is included in work capacity availability calculations.

The default value is `false`.
- **Default value:** false

### DoesAvlCalcInclPrimOnly

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 59.0
- **Description:** Specifies if primary members only are included in work capacity availability calculations. If the value is `false` both primary and secondary members of the service territory are included.

The default value is `false`.
- **Default value:** false

### EncryptionInfo

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 51.0

### EnrouteStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The en route status value for Appointment Assistant.

### InProgressDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the field service org settings.

The format for the values is a two-letter language code in small letters, for example, `fr` for French. If the language has regional dialects, add the two-letter country code in capital letters, for example, use `fr_BE` for Belgian French.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label of the field service org settings.

### MobileFeedbackEmails

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 53.0

### NoneDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### ScheduledDefaultStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

