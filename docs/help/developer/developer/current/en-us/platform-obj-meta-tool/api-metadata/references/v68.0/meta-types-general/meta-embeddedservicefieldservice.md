---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4da0e462bfafbc0b075f3c726dafae4a82a6a78cc7123bfe73733ea66ffd3b84
title: EmbeddedServiceFieldService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-embeddedservicefieldservice.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-embeddedservicefieldservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77dd64c22c1d2012261d093e3e60da48c6bfccd68f8801c2fd30c47e1390dd34
products:
  - Salesforce Platform
---

# EmbeddedServiceFieldService

Represents a setup node for creating an embedded Appointment Management deployment. This type extends the Metadata metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## File Suffix and Directory Location

EmbeddedServiceFieldService components are stored in a `DEVELOPER_NAME.EmbeddedServiceFieldService` file in the `EmbeddedServiceFieldService` folder.

## Version

EmbeddedServiceFieldService is available in API version 43.0 and later.

## Fields

### appointmentBookingFlowName

- **Field Type**: string
- **Description**: Name of the appointment booking flow for this embedded Appointment Management (beta) deployment.

### cancelApptBookingFlowName

- **Field Type**: string
- **Description**: Name of the appointment cancellation flow for this embedded Appointment Management (beta) deployment.

### embeddedServiceConfig

- **Field Type**: string
- **Description**: Required. The name of the Embedded Service configuration node.

### enabled

- **Field Type**: boolean
- **Description**: Required. Indicates whether this embedded Appointment Management deployment is enabled (`true`).

### fieldServiceConfirmCardImg

- **Field Type**: string
- **Description**: URL of the image used for the confirmation card in embedded Appointment Management (beta).

### fieldServiceHomeImg

- **Field Type**: string
- **Description**: URL of the image used for the home screen in embedded Appointment Management (beta).

### fieldServiceLogoImg

- **Field Type**: string
- **Description**: URL of the logo used for the home screen in embedded Appointment Management (beta).

### masterLabel

- **Field Type**: string
- **Description**: Required. Name of the embedded Appointment Management (beta) deployment.

### modifyApptBookingFlowName

- **Field Type**: string
- **Description**: Name of the appointment modification flow for this embedded Appointment Management (beta) deployment.

### shouldShowExistingAppointment

- **Field Type**: boolean
- **Description**: Specifies whether to display a button on the home screen for customers to access their existing appointments (`true`) or not (`false`). This field is `false` by default.

### shouldShowNewAppointment

- **Field Type**: boolean
- **Description**: Specifies whether to display a button on the home screen for customers to create a new appointment (`true`) or not (`false`). This field is `false` by default.

## Declarative Metadata Sample Definition



```xml
<?xml version="1.0" encoding="UTF-8"?>
<EmbeddedServiceFieldService xmlns="http://soap.sforce.com/2006/04/metadata">
    <appointmentBookingFlowName>ESW_FS_BookAppt_Main_Flow</appointmentBookingFlowName>
    <cancelApptBookingFlowName>ESW_FS_CancelAppt_Flow</cancelApptBookingFlowName>
    <embeddedServiceConfig>EswFS</embeddedServiceConfig>
    <enabled>true</enabled>
    <fieldServiceConfirmCardImg>https://google.com/AppointmentConfirmationImg.png</fieldServiceConfirmCardImg>
    <fieldServiceHomeImg>https://google.com/HeroImg.png</fieldServiceHomeImg>
    <fieldServiceLogoImg>https://google.com/logo.png</fieldServiceLogoImg>
    <masterLabel>EmbeddedServiceFieldService_Parent04IRM000000007p2AA_162d4270834</masterLabel>
    <modifyApptBookingFlowName>ESW_FS_ModifyAppt_Main_Flow</modifyApptBookingFlowName>
    <shouldShowExistingAppointment>true</shouldShowExistingAppointment>
    <shouldShowNewAppointment>true</shouldShowNewAppointment>
</EmbeddedServiceFieldService>
```

## Usage

**note:** Any changes you make to the image fields override what you’ve entered in Setup. We recommend setting your image URLs in Setup.
