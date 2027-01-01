---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c51ad8cd0f5bc855af49b4a49403adb1e3cb634ca7b575ec6d338b436f2fb3f8
title: Customer Profile Management Family
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_engagement_events_customer_profile_family_dmo_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_customer_profile_family_dmo_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f78c35ec462525a180583236b7f6d9b7fa406794b3e46acf52f4951fe4d1218c
description: "Customer Profile Management interactions capture new B2C Commerce customer account creation (user-register) and profile modifications (update-user-profile). These interactions map to five DMOs: Individual for core customer identity, ContactPointEmail for email addresses, ContactPointPhone for phone numbers, ContactPointAddress for physical addresses, and PartyIdentification for cross-system identity linking."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Customer Profile Management Family

Customer Profile Management interactions capture new B2C Commerce customer account creation (`user-register`) and profile modifications (`update-user-profile`). These interactions map to five DMOs: Individual for core customer identity, ContactPointEmail for email addresses, ContactPointPhone for phone numbers, ContactPointAddress for physical addresses, and PartyIdentification for cross-system identity linking.

Both interactions use these DMO structures. Different interactions populate different DMO objects based on the data they capture. These interactions use the Server2Server integration type.

## Individual DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `country` | `ResidenceCountry​Name` | Optional | Primary country where the person resides |
| `creationEventId` | `CreationEventId` | Optional | Event ID of the engagement event that created this record |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `LastModified​Date` | Required | Last profile update timestamp |
| `deviceId` | `Id` | Required | Identifier of the device sending the event |
| `firstName` | `FirstName` | Optional | First name of the person |
| `isAnonymous` | `IsAnonymous` | Required | Whether or not the person is anonymous (that is, not logged in) |
| `lastName` | `LastName` | Optional | Last name of the person |

## ContactPointEmail DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `creationEventId` | `CreationEventId` | Optional | Event ID of the engagement event that created this record |
| `creationEvent​Object` | `CreationEvent​Object` | Optional | Event object type of the engagement event that caused this to be created |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `deviceId` | `PartyId` | Required | Identifier of the device sending the event |
| `email` | `EmailAddress` | Required | Email address of the person |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a universally unique identifier (UUID) |

## ContactPointPhone DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `creationEventId` | `CreationEventId` | Optional | Event ID of the engagement event that created this record |
| `creationEvent​Object` | `CreationEvent​Object` | Optional | Event object type of the engagement event that caused this to be created |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `deviceId` | `PartyId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a UUID |
| `phoneNumber` | `TelephoneNumber` | Optional | Phone number |

## ContactPointAddress DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `addressLine1` | `AddressLine1` | Optional | Line 1 of the address |
| `addressLine2` | `AddressLine2` | Optional | Line 2 of the address |
| `city` | `CityId` | Optional | City of the address |
| `country` | `CountryId` | Optional | Country of the address |
| `creationEventId` | `CreationEventId` | Optional | Event ID of the engagement event that created this record |
| `creationEvent​Object` | `CreationEvent​Object` | Optional | Event object type of the engagement event that caused this to be created |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `LastModified​Date` | Required | When address was last updated |
| `deviceId` | `PartyId` | Required | Identifier of the device sending the event |
| `eventId` | `Id` | Required | Unique identifier of the event that the client generates, commonly a UUID |
| `isUsedFor​Billing` | `IsUsedFor​Billing` | Optional | Indication of whether the event corresponds to a billing address |
| `isUsedFor​Shipping` | `IsUsedFor​Shipping` | Optional | Indication of whether the event corresponds to a shipping address |
| `postalCode` | `PostalCodeId` | Optional | Postal code of the address |
| `stateProvince` | `StateProvinceId` | Optional | State or province of the address |

## PartyIdentification DMO

   
| Commerce Event Field | DMO Field | Required/Optional | Description |
| --- | --- | --- | --- |
| `creationEventId` | `CreationEventId` | Optional | Event ID of the engagement event that created this record |
| `creationEvent​Object` | `CreationEvent​Object` | Optional | Event object type of the engagement event that caused this to be created |
| `dateTime` | `CreatedDate` | Required | DateTime event occurred in ISO 8601 format |
| `dateTime` | `LastModified​Date` | Required | DateTime event occurred in ISO 8601 format |
| `deviceId` | `PartyId` | Required | Identifier of the device sending the event |
| `IDName` | `Name` | Optional | B2C Commerce registered CustomerId,B2C Commerce Usid, or B2C Commerce VisitorId |
| `IDType` | `PartyIdentification​TypeId` | Optional | B2C Commerce Registered CustomerId,B2C Commerce Usid, or B2C Commerce VisitorId |
| `partyIdentification​Id` | `Id` | Required | Registered customer shows CustomerId and guest customer shows visitorId plus guestId |
| `userId` | `Identification​Number` | Optional | B2C Commerce Registered CustomerId,B2C Commerce Usid, or B2C Commerce VisitorId |