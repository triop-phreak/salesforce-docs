---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c9c031764262dabafdfc3a2703ecd41c3802b3e92327e4161f0175bc75af5c
title: Customer Information Resource Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/Resource_mappings/customer-information-resource-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/customer-information-resource-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00bbf6c2a2a7fd3b18dc448cb82f13acfbf607b3ce14c76e3cd0461cbf5208e0
products:
  - Automotive
---
# Customer Information Resource Mapping

Here are the Salesforce objects that are mapped to CustomerInformation BOD:

- Account
- Contact
  - Contact

## Account

| Field              | Salesforce Mapping                   | Required | Field Path                                                                                                                             |
| :----------------- | :----------------------------------- | :------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Name               | DoingBusinessAsName                  | Yes      | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.DoingBusinessAsName                                  |
| BillingCity        | CityName                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.CityName                               |
| BillingCountry     | CountryID                            | No       | CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.CountryID                                                  |
| BillingPostalCode  | Postcode                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.Postcode                               |
| BillingState       | StateOrProvinceCountrySub-DivisionID | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.StateOrProvinceCountrySub-DivisionID   |
| BillingStreet      | StreetName                           | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.StreetName                             |
| Description        | CompanyDescription                   | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.CompanyDescription                                   |
| NumberOfEmployees  | NumberOfEmployeesNumeric             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.NumberOfEmployeesNumeric                             |
| Fax                | CompleteNumber                       | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.FaxCommunication.CompleteNumber       |
| Industry           | SegmentDescription                   | No       | CustomerInformation.CustomerInformationDetail.CustomerCharacteristic.CustomerSegment.SegmentDescription                                |
| Phone              | CompleteNumber                       | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.TelephoneCommunication.CompleteNumber |
| ShippingStreet     | StreetName                           | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.StreetName                             |
| ShippingCity       | CityName                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.CityName                               |
| ShippingState      | StateOrProvinceCountrySub-DivisionID | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.StateOrProvinceCountrySub-DivisionID   |
| ShippingPostalCode | Postcode                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.Postcode                               |
| ShippingCountry    | CountryID                            | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PostalAddress.CountryID                              |
| Type               | CustomerTypeCode                     | No       | CustomerInformation.CustomerInformationDetail.CustomerTypeCode                                                                         |

## Contact

| Field             | Salesforce Mapping                   | Required | Field Path                                                                                                                                                             |
| :---------------- | :----------------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Birthdate         | BirthDate                            | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.BirthDate                                             |
| Department        | Title                                | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.SpecifiedOccupation.Title                             |
| Email             | URIID                                | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.URICommunication.URIID                                |
| Fax               | CompleteNumber                       | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.FaxCommunication.CompleteNumber                       |
| MailingStreet     | StreetName                           | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.PostalAddress.StreetName                              |
| MailingCity       | CityName                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.PostalAddress.CityName                                |
| MailingState      | StateOrProvinceCountrySub-DivisionID | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.PostalAddress.StateOrProvinceCountrySub-DivisionID    |
| MailingPostalCode | Postcode                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.PostalAddress.Postcode                                |
| MailingCountry    | CountryID                            | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.PostalAddress.CountryID                               |
| MobilePhone       | CompleteNumber                       | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.TelephoneCommunication.CompleteNumber                 |
| Salutation        | Salutation                           | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.Salutation                                            |
| FirstName         | GivenName                            | Yes      | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.GivenName                                             |
| LastName          | FamilyName                           | Yes      | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.FamilyName                                            |
| OtherStreet       | StreetName                           | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.ResidenceAddress.StreetName                           |
| OtherCity         | CityName                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.ResidenceAddress.CityName                             |
| OtherState        | StateOrProvinceCountrySub-DivisionID | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.ResidenceAddress.StateOrProvinceCountrySub-DivisionID |
| OtherPostalCode   | Postcode                             | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.ResidenceAddress.Postcode                             |
| OtherCountry      | CountryID                            | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.ResidenceAddress.CountryID                            |
| Phone             | LocalNumber                          | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.TelephoneCommunication.LocalNumber                    |
| Title             | Title                                | No       | CustomerInformation.CustomerInformationDetail.CustomerParty.SpecifiedOrganization.PrimaryContact.SpecifiedPerson.Title                                                 |
