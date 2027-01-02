---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e11c79d3bf52718d1bdf5ad99106d4cee04a35204d20bb55c7d305c3a4e0253
title: AppointmentBookingInterop Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/appointmentbookinginterop/apex-interface-healthcloudext-appointmentbookinginterop.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-interface-healthcloudext-appointmentbookinginterop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 935fba2d57cfecd27048d8765d36e2dbe5bfe672180f3a937628079ad9fe038d
products:
  - Health
---

# AppointmentBookingInterop Interface

Contains default Apex implementation for healthcare appointment availability and booking.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

## Usage

Managing appointments from Health Cloud requires identifying the source system's time slot support; implementing the Health Cloud global `AppointmentBookingInterop` interface; transforming the input request to fit the source electronic health records (EHR) system; routing the request to the EHR system; and getting the appointment information back from an external appointment booking system.

The external appointment management system is commonly part of a larger electronic health records (EHR) system. The integration between Health Cloud and the EHR can be direct or via integration middleware such as Mulesoft.

The `OrgPermissions.HealthCloud` permission must be enabled in your Salesforce org to access the Health Cloud `AppointmentBookingInterop` interface and its methods.

You can use the default implementation `AppointmentBookingInteropFhirAdapter` provided by Health Cloud to make a call out to an external scheduling system of truth for appointment availability and booking. All communications with the external system use the FHIR 4 standard.

If implementing the default Health Cloud global interface isn’t right for your context, you can provide your own Apex class and integrate with your appointment management system in your own way. An ISV or a Salesforce partner with a Health Cloud license can distribute customized Apex code to your organization using packages.

To include more data in the response or change the structure of the response, create a custom version of the `findSlots` method. Your custom method can prepare the data in the response or map data to the list of time slots expected. Your custom method must use the same signature as the original method. After you create your custom `findSlots` method, incorporate it into a custom implementation of the `AppointmentBookingInterop` interface.

To have Intelligent Appointment Manager use your custom implementation of the `AppointmentBookingInterop` interface, update the active version of your Intelligent Appointment Management Configuration. From Setup, in the Intelligent Appointment Management Configuration, for Apex Class, enter your custom Apex class. If left blank, Intelligent Appointment Manager uses the default Apex class.

Use Salesforce platform Named Credentials to configure the class name and authentication for Apex callouts. Then, map the Name Credential name in the `AppointmentBookingConfig` setup object. The Apex delegator class uses the setup object to invoke the corresponding implementation between the default implementation or your own provided Apex implementation. See Named Credentials as Callout Endpoints in the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm).

- **[AppointmentBookingInterop Methods](#appointmentbookinginterop-methods)**

- **[AppointmentBookingInterop Example Implementation](#appointmentbookinginterop-example-implementation)**


    This is an example implementation of the default class `AppointmentBookingInteropFhirAdapter` that implements the `healthcloudext.AppointmentBookingInterop` interface.

## AppointmentBookingInterop Methods

The following are methods for `AppointmentBookingInterop`.

- **[bookAppointment(var1)](#bookappointmentvar1)**


    Creates the healthcare appointment in the external scheduling system.

- **[cancelAppointment(var1)](#cancelappointmentvar1)**


    Cancels the booking appointment in the external scheduling system.

- **[findSlots(var1)](#findslotsvar1)**


    Finds the available time slots for providers who match the patient’s needs.

- **[getSlotStatus(var1)](#getslotstatusvar1)**


    Retrieves the status of the time period slot that’s assigned to the appointment.

### `bookAppointment(var1)`

Creates the healthcare appointment in the external scheduling system.

#### Signature

`public healthcloudext.BookAppointmentResponse bookAppointment(healthcloudext.BookAppointmentRequest var1)`


#### Parameters

- _var1_

  - : Type: [healthcloudext.BookAppointmentRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookappointmentrequest/apex-class-healthcloudext-bookappointmentrequest.md#bookappointmentrequest-class)

#### Return Value

Type: [healthcloudext.BookAppointmentResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookappointmentresponse/apex-class-healthcloudext-bookappointmentresponse.md#bookappointmentresponse-class)

### `cancelAppointment(var1)`

Cancels the booking appointment in the external scheduling system.

#### Signature

`public healthcloudext.CancelAppointmentResponse cancelAppointment(healthcloudext.CancelAppointmentRequest var1)`


#### Parameters

- _var1_

  - : Type: [healthcloudext.CancelAppointmentRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/cancelappointmentrequest/apex-class-healthcloudext-cancelappointmentrequest.md#cancelappointmentrequest-class)

#### Return Value

Type: [healthcloudext.CancelAppointmentResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/cancelappointmentresponse/apex-class-healthcloudext-cancelappointmentresponse.md#cancelappointmentresponse-class)

### `findSlots(var1)`

Finds the available time slots for providers who match the patient’s needs.

The `findSlots` method accepts `FindSlotsRequest` as a parameter. The `FindSlotsRequest` class extends the `AppointmentBase` class and inherits its properties, including details about the care provider such as code sets, identifiers, and the source system used for scheduling.

#### Signature

`public Map<String,List<healthcloudext.Slot>> findSlots(healthcloudext.FindSlotsRequest var1)`


#### Parameters

- _var1_

  - : Type: [healthcloudext.FindSlotsRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/findslotsrequest/apex-class-healthcloudext-findslotsrequest.md#findslotsrequest-class)

#### Return Value

Type: Map\<String,List\<[healthcloudext.Slot](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/slot/apex-class-healthcloudext-slot.md#slot-class)>>

### `getSlotStatus(var1)`

Retrieves the status of the time period slot that’s assigned to the appointment.

#### Signature

`public healthcloudext.Slot getSlotStatus(healthcloudext.GetSlotStatusRequest var1)`


#### Parameters

- _var1_

  - : Type: [healthcloudext.GetSlotStatusRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/getslotstatusrequest/apex-class-healthcloudext-getslotstatusrequest.md#getslotstatusrequest-class)

#### Return Value

Type: [healthcloudext.Slot](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/slot/apex-class-healthcloudext-slot.md#slot-class)

## AppointmentBookingInterop Example Implementation

This is an example implementation of the default class `AppointmentBookingInteropFhirAdapter` that implements the `healthcloudext.AppointmentBookingInterop` interface.



```apex

global class AppointmentBookingInteropFhirAdapter implement healthcloudext.AppointmentBookingInterop{
   static final String DEFAULT_ERROR_MESSAGE = 'Error during callout to the external system';
   static final String DEFAULT_ERROR_CODE = '500';

   /*
      @Method Name: findSlots
      @Param: request Type: healthcloudext.FindSlotsRequest
      @Desc: FindSlot implementation
   */
   global Map<String,List<Slot>> findSlots(FindSlotsRequest request)

   /*
      @Method Name: bookAppointment
      @Param: request Type: healthcloudext.BookAppointmentRequest
      @Desc: Book Appointment implementation
   */
   global BookAppointmentResponse bookAppointment(BookAppointmentRequest request)

   /*
   @Method Name: getSlotStatus
   @Param: request Type: healthcloudext.GetSlotStatusRequest
   @Desc: getSlotStatus implementation
   */
   global Slot getSlotStatus(GetSlotStatusRequest request)

   /*
   @Method Name: cancelAppointment
   @Param: request Type: healthcloudext.CancelAppointmentRequest
   @Desc: Cancel Appointment implementation
   */
   global CancelAppointmentResponse cancelAppointment(CancelAppointmentRequest request)
}
```
