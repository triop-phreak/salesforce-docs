---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d73fb087e1ff575b14d7e8b1fe99a199e46bcf95f6ed6087f9124062d0fb5792
title: EmbeddedServiceDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-embeddedservicedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-embeddedservicedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 777e6768b8b8eab789eec09f942c94362a879a6c4c105e0c458c96058834e625
products:
  - Salesforce Platform
---
# EmbeddedServiceDetail

Represents a metadata catalog object that exposes fields from the underlying Embedded Service setup objects defined in each EmbeddedServiceConfig deployment for guest users. Guest users don’t have direct access to the Embedded Service setup objects.

**note:** Any changes you make to the image fields override what you’ve entered in Setup. We recommend setting your image URLs in Setup.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### AvatarImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the image used as the agent avatar image.

### ContrastInvertedColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** Accent branding color used in the embedded component, displayed as a hexadecimal value. Changes made to this field in the API aren’t reflected in the embedded component.

### ContrastPrimaryColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the `ContrastPrimaryColor` field in the EmbeddedServiceBranding setup object.

### CustomMinimizedComponent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The custom Aura component that’s used for the minimized state for this Embedded Chat deployment.

### CustomPrechatComponent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The custom Aura component that’s used for the pre-chat page for this Embedded Chat deployment.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Developer name for the EmbeddedServiceConfig.

### FieldServiceConfirmCardImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the image used for the confirmation card in embedded Appointment Management (beta).

### FieldServiceHomeImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the image used for the home screen in embedded Appointment Management (beta).

### FieldServiceLogoImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the logo used for the home screen in embedded Appointment Management (beta).

### Font

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Font used in the chat text of the Embedded Chat window.

### FontSize

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 42.0
- **Description:** Font size for the embedded component.

Possible values are:

- Small
- Medium
- Large
- **Possible values:**
  - **Small** — Small
  - **Medium** — Medium
  - **Large** — Large

### Height

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** Height of the embedded component.

### IsFieldServiceEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Specifies whether Field Service is enabled for this Embedded Service deployment (`true`) or not (`false`). Embedded Appointment Management is currently beta.

### IsLiveAgentEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Specifies whether Chat is enabled for this Embedded Service deployment (`true`) or not (`false`).

### IsOfflineCaseEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0
- **Description:** Specifies whether offline support is enabled for this Embedded Chat deployment (`true`) or not (`false`).

### IsPrechatEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Value of the `PrechatEnabled` field in the EmbeddedServiceLiveAgent setup object.

### IsQueuePositionEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0
- **Description:** Specifies whether queue position (displaying the customer’s place in line while they wait for an agent) is enabled for this Embedded Chat deployment (`true`) or not (`false`).

### NavBarColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the `NavBarColor` field in the EmbeddedServiceBranding setup object.

### NavBarTextColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** This field is used to set the text color for the header.

### OfflineCaseBackgroundImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** URL of the image used for the background for the offline support case form in Embedded Chat.

### PrechatBackgroundImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the image used for the background for the pre-chat form in Embedded Chat.

### PrimaryColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the `PrimaryColor` field in the EmbeddedServiceBranding setup object.

### SecondaryColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the `SecondaryColor` field in the EmbeddedServiceBranding setup object.

### SecondaryNavBarColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** This field is used to set the color of a secondary header.

### ShouldHideAuthDialog

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0
- **Description:** Specifies whether the prompt that the customer log in again during a flow should be hidden (`true`) or not (`false`). When it’s hidden, the customer is taken directly to your login page.

### ShouldShowExistingAppointment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Specifies whether to display a button on the home screen for customers to access their existing appointments (`true`) or not (`false`) for embedded Appointment Management (beta).

### ShouldShowNewAppointment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** Specifies whether to display a button on the home screen for customers to create a new appointment (`true`) or not (`false`) for embedded Appointment Management (beta).

### Site

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the `Site` field in the EmbeddedServiceConfig setup object.

### SmallCompanyLogoImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the logo image used with Embedded Chat.

### WaitingStateBackgroundImg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** URL of the image used for the background image in Embedded Chat while the customer waits to be connected with a support agent.

### Width

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** Width of the embedded component.

