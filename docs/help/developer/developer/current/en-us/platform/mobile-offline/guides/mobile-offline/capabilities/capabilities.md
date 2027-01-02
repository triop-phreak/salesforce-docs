---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 601e65fd61b0ba73c6d5518ef98488df4129e98ad9cbf7ff668bca1af9fb40a2
title: Use Mobile Device Features in Mobile Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/capabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/capabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b923a63a8d7ebe8e24c5ef3f9c6c5e384d3c9c065e3e9a1214ad3f68a81f6edd
products:
  - Mobile App
---

# Use Mobile Device Features in Mobile Apps

Mobile capabilities let you use mobile device features from within a Lightning web component. Access camera and location detection hardware, and platform features like contacts and calendar data, right from your component code. Build Lightning apps that feel like native mobile apps using these mobile-specific features.

Mobile capabilities are built by Salesforce using the Nimbus framework. Nimbus creates a bridge between Lightning web components and a mobile device’s native operating system and hardware. Nimbus plugins use the Nimbus framework, and are compiled into Salesforce mobile apps, with each plugin providing access to a specific feature area.

Nimbus plugins expose native features to Lightning web components through JavaScript APIs, allowing you to easily access these features in your Lightning web components.

Mobile capabilities built with Nimbus can only be used when your Lightning web component runs in a supported mobile app running on a mobile device. They are built on, and depend on, compiled code included in the mobile app. They **cannot** be used on desktop, or in a mobile web browser.

## Mobile Capabilities Compatibility Summary

Mobile capabilities are supported individually by each Salesforce mobile app. Not every mobile capability is supported in every mobile app. The following table provides a compatibility overview, but see the compatibility topic for each mobile capability for full compatibility details.

| Mobile Capability                                                             | Salesforce Mobile                                                                  | Salesforce Mobile App Plus                                                     | Mobile Publisher                                                             | Field Service Mobile                                                               |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [AppReviewService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/appreviewservice/use-appreviewservice-compatibility.md)    | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)   | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       |
| [BarcodeScanner](https://developer.salesforce.com/docs/platform/mobile-offline/guide/barcodescanner/use-barcodescanner-compatibility.md)          | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)           | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Limited Support](https://developer.salesforce.com/media/mobile-offline/icon_caution.png) See note. |
| [BiometricsService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/biometricsservice/use-biometricsservice-compatibility.md) | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)           | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       |
| [CalendarService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/calendarservice/use-calendarservice-compatibility.md)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png) iOS only. | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       |
| [ContactsService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/contactsservice/use-contactsservice-compatibility.md)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png) iOS only. | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       |
| [DocumentScanner](https://developer.salesforce.com/docs/platform/mobile-offline/guide/documentscanner/use-documentscanner-compatibility.md)       | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)           | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png) | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               |
| [GeofencingService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/geofencingservice/use-geofencingservice-compatibility.md) | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)   | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png) | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               |
| [HealthService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/healthservice/use-healthservice-compatibility.md)             | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)   | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       |
| [LocationService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/locationservice/use-locationservice-compatibility.md)       | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png) Android only. | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)           | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               |
| [NFCService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/nfcservice/use-nfcservice-compatibility.md)                      | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)           | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)         | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               |
| [PaymentsService](https://developer.salesforce.com/docs/platform/mobile-offline/guide/paymentsservice/use-paymentsservice-compatibility.md)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)       | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png)   | ![Not Supported](https://developer.salesforce.com/media/mobile-offline/icon_not_supported.png) | ![Supported](https://developer.salesforce.com/media/mobile-offline/icon_supported.png)               |

**note:** The Field Service Mobile app provides an alternative implementation of BarcodeScanner. See [Scan Barcodes on a Mobile Device](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_lwc_barcode_scanner.htm) in the _Field Service Developer Guide_ for details.

- **[Request an App Review on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/appreviewservice/use-appreviewservice.md)**


    A Lightning web component can use a mobile device to prompt users to rate and submit a review of your app to the app stores (Apple and Google). Their feedback can help improve your app experience, encourage downloads, and improve your app’s discoverability.

- **[Scan Barcodes on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/barcodescanner/use-barcodescanner.md)**


    A Lightning web component can use a mobile device’s camera and mobile OS platform features to scan a barcode, such as a UPC symbol or QR code. When a barcode is successfully scanned, the data that was read from the barcode is returned to the Lightning web component that invoked it.

- **[Access a Mobile Device’s Biometrics Capabilities](https://developer.salesforce.com/docs/platform/mobile-offline/guide/biometricsservice/use-biometricsservice.md)**


    A Lightning web component can use a device’s biometrics functionality to prompt a user to confirm their identity. When these biometrics-related actions occur, the result is returned to the Lightning web component that invoked it.

- **[Manage Calendar Events on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/calendarservice/use-calendarservice.md)**


    A Lightning web component can use a device’s calendar functionality to create, read, update, and delete calendar events to and from the device. When these calendar-related actions occur, the event data is returned to the Lightning web component that invoked it.

- **[Access and Manage Contacts on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/contactsservice/use-contactsservice.md)**


    A Lightning web component can use a mobile device’s contacts features to select contacts from the device's address book or save new contacts to it. When contacts are selected, they’re returned to the Lightning web component that invoked it. Your component can then import the contacts into Salesforce, attach contact data to a record, or otherwise process the contacts as needed. Your component can also take contact information from Salesforce and export it to create a new contact on the device.

- **[Scan Documents on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/documentscanner/use-documentscanner.md)**


    A Lightning web component can use a device’s camera and optical character recognition (OCR) to scan documents. When a document is successfully scanned, text data extracted from the scanned document is returned to the Lightning web component that invoked it. DocumentScanner recognizes printed text and handwritten form factors. However, DocumentScanner provides the most accurate results when scanning printed text compared handwritten text, which varies on the legibility of handwritten characters.

- **[Monitor Geofence Regions on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/geofencingservice/use-geofencingservice.md)**


    A Lightning web component can use a mobile device’s location features to determine a user’s current location to the user’s proximity to areas that may be of interest, or to perform location-related tasks. The longitude, latitude, and radius define a geofence around the regions of interest.

- **[Access Health Data on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/healthservice/use-healthservice.md)**


    A Lightning web component can use a mobile device’s health store to read and write a user’s body-weight records. Your component can read weight history to display it in a Salesforce record, or write a new weight measurement back to the device’s health store.

- **[Use Location on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/locationservice/use-locationservice.md)**


    A Lightning web component can use a mobile device’s location features to determine the current location of the device and, by association, the person who is holding it. You can access the device’s current location at a moment in time, or you can subscribe to location changes, and receive updates to the device’s location when it changes significantly.

- **[Interact with NFC Tags on a Mobile Device](https://developer.salesforce.com/docs/platform/mobile-offline/guide/nfcservice/use-nfcservice.md)**


    A Lightning web component can use a device’s native NFC functionality to read, erase, and write to NFC tags. When an NFC operation is successful, the text data extracted from the NFC tag or a simple success message is returned to the Lightning web component that invoked it.

- **[Accept On-Site Payments with Tap-to-Pay](https://developer.salesforce.com/docs/platform/mobile-offline/guide/paymentsservice/use-paymentsservice.md)**


    A Lightning web component can use a mobile device to let your customers use the Tap-to-Pay capability of the Payments plug-in to pay mobile workers directly. The Field Service mobile app then integrates with Pay Now to connect the Lightning web component to a secure payment system that processes the interaction.
