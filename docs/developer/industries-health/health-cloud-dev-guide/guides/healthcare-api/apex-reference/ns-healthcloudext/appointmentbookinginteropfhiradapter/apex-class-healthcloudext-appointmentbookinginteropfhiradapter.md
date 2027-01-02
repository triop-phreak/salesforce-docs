---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cec4a24b9d23c90f069cea1e35605e64895d1e053467019e286009d3bf09d7b0
title: AppointmentBookingInteropFhirAdapter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/appointmentbookinginteropfhiradapter/apex-class-healthcloudext-appointmentbookinginteropfhiradapter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-appointmentbookinginteropfhiradapter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd5ddb9aad15b222da967c6d4a205c3bbc2b6af46ea5ba0a420a35cde578c66
products:
  - Health
---

# AppointmentBookingInteropFhirAdapter Class

Represents the global class that implements the `AppointmentBookingInterop` interface.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[AppointmentBookingInteropFhirAdapter Methods](#appointmentbookinginteropfhiradapter-methods)**

## AppointmentBookingInteropFhirAdapter Methods

The following are methods for `AppointmentBookingInteropFhirAdapter`.

- **[bookAppointment(request)](#bookappointmentrequest)**


    Contains set of options to book a healthcare appointment with the external scheduling system.

- **[cancelAppointment(request)](#cancelappointmentrequest)**


    Contains set of options to cancel the booked appointment from the external scheduling system.

- **[findSlots(request)](#findslotsrequest)**


    Contains set of options to find available time slots for healthcare providers who match the patient’s needs.

- **[getSlotStatus(request)](#getslotstatusrequest)**


    Contains set of options to retrieve the slot status.

### `bookAppointment(request)`

Contains set of options to book a healthcare appointment with the external scheduling system.

#### Signature

`public healthcloudext.BookAppointmentResponse bookAppointment(healthcloudext.BookAppointmentRequest request)`


#### Parameters

- _request_

  - : Type: [healthcloudext.BookAppointmentRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookappointmentrequest/apex-class-healthcloudext-bookappointmentrequest.md#bookappointmentrequest-class)

#### Return Value

Type: [healthcloudext.BookAppointmentResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookappointmentresponse/apex-class-healthcloudext-bookappointmentresponse.md#bookappointmentresponse-class)

### `cancelAppointment(request)`

Contains set of options to cancel the booked appointment from the external scheduling system.

#### Signature

`public healthcloudext.CancelAppointmentResponse cancelAppointment(healthcloudext.CancelAppointmentRequest request)`


#### Parameters

- _request_

  - : Type: [healthcloudext.CancelAppointmentRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/cancelappointmentrequest/apex-class-healthcloudext-cancelappointmentrequest.md#cancelappointmentrequest-class)

#### Return Value

Type: [healthcloudext.CancelAppointmentResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/cancelappointmentresponse/apex-class-healthcloudext-cancelappointmentresponse.md#cancelappointmentresponse-class)

### `findSlots(request)`

Contains set of options to find available time slots for healthcare providers who match the patient’s needs.

#### Signature

`public Map<String,List<healthcloudext.Slot>> findSlots(healthcloudext.FindSlotsRequest request)`


#### Parameters

- _request_

  - : Type: [healthcloudext.FindSlotsRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/findslotsrequest/apex-class-healthcloudext-findslotsrequest.md#findslotsrequest-class)

#### Return Value

Type: Map\<String,List\<[healthcloudext.Slot](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/slot/apex-class-healthcloudext-slot.md#slot-class)>>

### `getSlotStatus(request)`

Contains set of options to retrieve the slot status.

#### Signature

`public healthcloudext.Slot getSlotStatus(healthcloudext.GetSlotStatusRequest request)`


#### Parameters

- _request_

  - : Type: [healthcloudext.GetSlotStatusRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/getslotstatusrequest/apex-class-healthcloudext-getslotstatusrequest.md#getslotstatusrequest-class)

#### Return Value

Type: [healthcloudext.Slot](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/slot/apex-class-healthcloudext-slot.md#slot-class)
