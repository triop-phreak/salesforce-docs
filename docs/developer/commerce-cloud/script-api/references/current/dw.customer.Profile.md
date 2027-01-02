---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b7b66dbb67f043a1834ae0bd6df5b3d6f4ad395a81e27d3a51fa2821ed0860e
title: Class Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.Profile.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbe47607970190d53fe77d0068a471c40dcb4cdaf6221cb71306d3edb4dbc74e
products:
  - B2C Commerce
---

# Class Profile

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.customer.EncryptedObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.EncryptedObject.md)
        - [dw.customer.Profile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md)

The class represents a customer profile. It also provides access to the
customers address book and credentials.


**Note:** this class handles sensitive security-related data.
Pay special attention to PCI DSS v3. requirements 2, 4, and 12.



## Property Summary

| Property                                                                             | Description                                                                     |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| [addressBook](#addressbook): [AddressBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md) `(read-only)` | Returns the customer's address book.                                            |
| [birthday](#birthday): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)                                      | Returns the customer's birthday as a date.                                      |
| [companyName](#companyname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                            | Returns the customer's company name.                                            |
| [credentials](#credentials): [Credentials](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Credentials.md) `(read-only)` | Returns the customer's credentials.                                             |
| [customer](#customer): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)`             | Returns the customer object related to this profile.                            |
| [customerNo](#customerno): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                | Returns the customer's number, which is a number used to identify the Customer. |
| [email](#email): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                        | Returns the customer's email address.                                           |
| [emailVerified](#emailverified): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`        | Returns whether the customer's email has been verified.                         |
| [fax](#fax): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                            | Returns the fax number to use for the customer.                                 |
| [female](#female): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                      | Indicates that the customer is female when set to true.                         |
| [firstName](#firstname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                | Returns the customer's first name.                                              |
| [gender](#gender): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)                                | Returns the customer's gender.                                                  |
| [jobTitle](#jobtitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                  | Returns the customer's job title.                                               |
| [lastLoginTime](#lastlogintime): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`              | Returns the last login time of the customer.                                    |
| [lastName](#lastname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                  | Returns the customer's last name.                                               |
| [lastVisitTime](#lastvisittime): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`              | Returns the last visit time of the customer.                                    |
| [male](#male): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                          | Indicates that the customer is male when set to true.                           |
| [nextBirthday](#nextbirthday): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`                | Returns the upcoming customer's birthday as a date.                             |
| [phoneBusiness](#phonebusiness): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                        | Returns the business phone number to use for the customer.                      |
| [phoneHome](#phonehome): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                | Returns the phone number to use for the customer.                               |
| [phoneMobile](#phonemobile): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                            | Returns the mobile phone number to use for the customer.                        |
| [preferredLocale](#preferredlocale): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                    | Returns the customer's preferred locale.                                        |
| [preferredStoreId](#preferredstoreid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                  | Returns the stored preferred store ID for the current site, or null if unset.   |
| [previousLoginTime](#previouslogintime): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`      | Returns the time the customer logged in prior to the current login.             |
| [previousVisitTime](#previousvisittime): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`      | Returns the time the customer visited the store prior to the current visit.     |
| [salutation](#salutation): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                              | Returns the salutation to use for the customer.                                 |
| [secondName](#secondname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                              | Returns the customer's second name.                                             |
| [suffix](#suffix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                      | Returns the customer's suffix, such as "Jr." or "Sr.".                          |
| [taxID](#taxid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                        | Returns the tax ID value.                                                       |
| [taxIDMasked](#taxidmasked): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`              | Returns the masked value of the tax ID.                                         |
| [taxIDType](#taxidtype): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)                          | Returns the tax ID type.                                                        |
| [title](#title): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)                                        | Returns the customer's title, such as "Mrs" or "Mr".                            |
| [wallet](#wallet): [Wallet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Wallet.md) `(read-only)`                     | Returns the wallet of this customer.                                            |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                | Description                                                                     |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [getAddressBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getaddressbook)()                                             | Returns the customer's address book.                                            |
| [getBirthday](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getbirthday)()                                                   | Returns the customer's birthday as a date.                                      |
| [getCompanyName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getcompanyname)()                                             | Returns the customer's company name.                                            |
| [getCredentials](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getcredentials)()                                             | Returns the customer's credentials.                                             |
| [getCustomer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getcustomer)()                                                   | Returns the customer object related to this profile.                            |
| [getCustomerNo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getcustomerno)()                                               | Returns the customer's number, which is a number used to identify the Customer. |
| [getEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getemail)()                                                         | Returns the customer's email address.                                           |
| [getFax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getfax)()                                                             | Returns the fax number to use for the customer.                                 |
| [getFirstName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getfirstname)()                                                 | Returns the customer's first name.                                              |
| [getGender](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getgender)()                                                       | Returns the customer's gender.                                                  |
| [getJobTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getjobtitle)()                                                   | Returns the customer's job title.                                               |
| [getLastLoginTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getlastlogintime)()                                         | Returns the last login time of the customer.                                    |
| [getLastName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getlastname)()                                                   | Returns the customer's last name.                                               |
| [getLastVisitTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getlastvisittime)()                                         | Returns the last visit time of the customer.                                    |
| [getNextBirthday](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getnextbirthday)()                                           | Returns the upcoming customer's birthday as a date.                             |
| [getPhoneBusiness](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getphonebusiness)()                                         | Returns the business phone number to use for the customer.                      |
| [getPhoneHome](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getphonehome)()                                                 | Returns the phone number to use for the customer.                               |
| [getPhoneMobile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getphonemobile)()                                             | Returns the mobile phone number to use for the customer.                        |
| [getPreferredLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getpreferredlocale)()                                     | Returns the customer's preferred locale.                                        |
| [getPreferredStoreId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getpreferredstoreid)()                                   | Returns the stored preferred store ID for the current site, or null if unset.   |
| [getPreviousLoginTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getpreviouslogintime)()                                 | Returns the time the customer logged in prior to the current login.             |
| [getPreviousVisitTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getpreviousvisittime)()                                 | Returns the time the customer visited the store prior to the current visit.     |
| [getSalutation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getsalutation)()                                               | Returns the salutation to use for the customer.                                 |
| [getSecondName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getsecondname)()                                               | Returns the customer's second name.                                             |
| [getSuffix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getsuffix)()                                                       | Returns the customer's suffix, such as "Jr." or "Sr.".                          |
| [getTaxID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#gettaxid)()                                                         | Returns the tax ID value.                                                       |
| [getTaxIDMasked](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#gettaxidmasked)()                                             | Returns the masked value of the tax ID.                                         |
| [getTaxIDType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#gettaxidtype)()                                                 | Returns the tax ID type.                                                        |
| [getTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#gettitle)()                                                         | Returns the customer's title, such as "Mrs" or "Mr".                            |
| [getWallet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#getwallet)()                                                       | Returns the wallet of this customer.                                            |
| [isEmailVerified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#isemailverified)()                                           | Returns whether the customer's email has been verified.                         |
| [isFemale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#isfemale)()                                                         | Indicates that the customer is female when set to true.                         |
| [isMale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#ismale)()                                                             | Indicates that the customer is male when set to true.                           |
| [setBirthday](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setbirthdaydate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md))                       | Sets the customer's birthday as a date.                                         |
| [setCompanyName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setcompanynamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))           | Sets the customer's company name.                                               |
| [setEmail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setemailstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                       | Sets the customer's email address.                                              |
| [setFax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setfaxstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                           | Sets the fax number to use for the customer.                                    |
| [setFirstName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setfirstnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the customer's first name.                                                 |
| [setGender](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setgendernumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md))                     | Sets the customer's gender.                                                     |
| [setJobTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setjobtitlestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sets the customer's job title.                                                  |
| [setLastName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setlastnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                 | Sets the customer's last name.                                                  |
| [setPhoneBusiness](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setphonebusinessstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))       | Sets the business phone number to use for the customer.                         |
| [setPhoneHome](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setphonehomestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the phone number to use for the customer.                                  |
| [setPhoneMobile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setphonemobilestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))           | Sets the mobile phone number to use for the customer.                           |
| [setPreferredLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setpreferredlocalestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))   | Sets the customer's preferred locale.                                           |
| [setPreferredStoreId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setpreferredstoreidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the preferred store ID for the current site.                               |
| ~~[setSaluation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setsaluationstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~           | Sets the salutation to use for the customer.                                    |
| [setSalutation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setsalutationstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))             | Sets the salutation to use for the customer.                                    |
| [setSecondName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setsecondnamestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))             | Sets the customer's second name.                                                |
| [setSuffix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setsuffixstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                     | Sets the the customer's suffix.                                                 |
| [setTaxID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#settaxidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                       | Sets the tax ID value.                                                          |
| [setTaxIDType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#settaxidtypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))               | Sets the tax ID type.                                                           |
| [setTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#settitlestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                       | Sets the customer's title.                                                      |

### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### addressBook
- addressBook: [AddressBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md) `(read-only)`
  - : Returns the customer's address book.


---

### birthday
- birthday: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the customer's birthday as a date.


---

### companyName
- companyName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's company name.


---

### credentials
- credentials: [Credentials](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Credentials.md) `(read-only)`
  - : Returns the customer's credentials.


---

### customer
- customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) `(read-only)`
  - : Returns the customer object related to this profile.


---

### customerNo
- customerNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the customer's number, which is a number used to identify the Customer.


---

### email
- email: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's email address.


---

### emailVerified
- emailVerified: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns whether the customer's email has been verified.
      
      
      This is a read-only field. The field value cannot be set externally and will be set in platform based on
      following rules:
      
      
      
      - If the Email Verification Site Preference under LoginPreferences is disabled: the value for this field will  always be NULL;
      - If the Email Verification Site Preference under LoginPreferences is enabled:  
        - If the incoming email value is the same as existing email and email was previously verified, the value for    this field will remain unchanged as TRUE;
        - If the incoming email value is the same as existing email and email was not previously verified, the value    for this field will remain unchanged as FALSE;
        - If the incoming email value is not the same as existing email, the value for this field will be set to FALSE    no matter the previous state;



---

### fax
- fax: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the fax number to use for the customer.
      The length is restricted to 32 characters.



---

### female
- female: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates that the customer is female when set to true.


---

### firstName
- firstName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's first name.


---

### gender
- gender: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the customer's gender.


---

### jobTitle
- jobTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's job title.


---

### lastLoginTime
- lastLoginTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the last login time of the customer.


---

### lastName
- lastName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's last name.


---

### lastVisitTime
- lastVisitTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the last visit time of the customer.


---

### male
- male: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates that the customer is male when set to true.


---

### nextBirthday
- nextBirthday: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the upcoming customer's birthday as a date.
      If the customer already had birthday this year the method returns the birthday of the next year.
      Otherwise its birthday in this year.
      If the customer has not set a birthday this method returns null.



---

### phoneBusiness
- phoneBusiness: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the business phone number to use for the customer.


---

### phoneHome
- phoneHome: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the phone number to use for the customer.


---

### phoneMobile
- phoneMobile: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the mobile phone number to use for the customer.


---

### preferredLocale
- preferredLocale: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's preferred locale.


---

### preferredStoreId
- preferredStoreId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the stored preferred store ID for the current site, or null if unset.
      The ID is returned without checking whether the store exists or belongs to the current site.
      IDs for deleted or unknown stores are returned unchanged. There is no global Default value or fallback.



---

### previousLoginTime
- previousLoginTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the time the customer logged in prior to the current login.


---

### previousVisitTime
- previousVisitTime: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the time the customer visited the store prior to the current visit.


---

### salutation
- salutation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the salutation to use for the customer.


---

### secondName
- secondName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second name.


---

### suffix
- suffix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suffix, such as "Jr." or "Sr.".


---

### taxID
- taxID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tax ID value. The value is returned either plain
      text if the current context allows plain text access, or
      if it's not allowed, the ID value will be returned masked.
      The following criteria must be met in order to have plain text access:
      
      
      
      - the method call must happen in the context of a storefront request;
      - the current customer must be registered and authenticated;
      - it is the profile of the current customer;
      - and the current protocol is HTTPS.



---

### taxIDMasked
- taxIDMasked: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the masked value of the tax ID.


---

### taxIDType
- taxIDType: [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the tax ID type.


---

### title
- title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's title, such as "Mrs" or "Mr".


---

### wallet
- wallet: [Wallet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Wallet.md) `(read-only)`
  - : Returns the wallet of this customer.


---

## Method Details

### getAddressBook()
- getAddressBook(): [AddressBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.AddressBook.md)
  - : Returns the customer's address book.

    **Returns:**
    - the customer's address book.


---

### getBirthday()
- getBirthday(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the customer's birthday as a date.

    **Returns:**
    - the customer's birthday as a date.


---

### getCompanyName()
- getCompanyName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's company name.

    **Returns:**
    - the customer's company name.


---

### getCredentials()
- getCredentials(): [Credentials](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Credentials.md)
  - : Returns the customer's credentials.

    **Returns:**
    - the customer's credentials.


---

### getCustomer()
- getCustomer(): [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)
  - : Returns the customer object related to this profile.

    **Returns:**
    - customer object related to profile.


---

### getCustomerNo()
- getCustomerNo(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's number, which is a number used to identify the Customer.

    **Returns:**
    - the customer's number.


---

### getEmail()
- getEmail(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's email address.

    **Returns:**
    - the customer's email address.


---

### getFax()
- getFax(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the fax number to use for the customer.
      The length is restricted to 32 characters.


    **Returns:**
    - the fax mobile phone number to use for the customer.


---

### getFirstName()
- getFirstName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's first name.

    **Returns:**
    - the customer's first name.


---

### getGender()
- getGender(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the customer's gender.

    **Returns:**
    - the customer's gender.


---

### getJobTitle()
- getJobTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's job title.

    **Returns:**
    - the customer's job title.


---

### getLastLoginTime()
- getLastLoginTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the last login time of the customer.

    **Returns:**
    - the time, when the customer was last logged in.


---

### getLastName()
- getLastName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's last name.

    **Returns:**
    - the customer's last name.


---

### getLastVisitTime()
- getLastVisitTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the last visit time of the customer.

    **Returns:**
    - the time, when the customer has visited the storefront the
              last time (with enabled remember me functionality).



---

### getNextBirthday()
- getNextBirthday(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the upcoming customer's birthday as a date.
      If the customer already had birthday this year the method returns the birthday of the next year.
      Otherwise its birthday in this year.
      If the customer has not set a birthday this method returns null.


    **Returns:**
    - the customer's next birthday as a date.


---

### getPhoneBusiness()
- getPhoneBusiness(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the business phone number to use for the customer.

    **Returns:**
    - the business phone number to use for the customer.


---

### getPhoneHome()
- getPhoneHome(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the phone number to use for the customer.

    **Returns:**
    - the phone number to use for the customer.


---

### getPhoneMobile()
- getPhoneMobile(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the mobile phone number to use for the customer.

    **Returns:**
    - the mobile phone number to use for the customer.


---

### getPreferredLocale()
- getPreferredLocale(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's preferred locale.

    **Returns:**
    - the customer's preferred locale.


---

### getPreferredStoreId()
- getPreferredStoreId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the stored preferred store ID for the current site, or null if unset.
      The ID is returned without checking whether the store exists or belongs to the current site.
      IDs for deleted or unknown stores are returned unchanged. There is no global Default value or fallback.


    **Returns:**
    - the stored preferred store ID for the current site, or null if unset

    **Throws:**
    - IllegalArgumentException - if there is no current site


---

### getPreviousLoginTime()
- getPreviousLoginTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the time the customer logged in prior to the current login.

    **Returns:**
    - the time the customer logged in prior to the current login.


---

### getPreviousVisitTime()
- getPreviousVisitTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the time the customer visited the store prior to the current visit.

    **Returns:**
    - the time the customer visited the store prior to the current visit.


---

### getSalutation()
- getSalutation(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the salutation to use for the customer.

    **Returns:**
    - the salutation to use for the customer.


---

### getSecondName()
- getSecondName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's second name.

    **Returns:**
    - the customer's second name.


---

### getSuffix()
- getSuffix(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's suffix, such as "Jr." or "Sr.".

    **Returns:**
    - the customer's suffix.


---

### getTaxID()
- getTaxID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tax ID value. The value is returned either plain
      text if the current context allows plain text access, or
      if it's not allowed, the ID value will be returned masked.
      The following criteria must be met in order to have plain text access:
      
      
      
      - the method call must happen in the context of a storefront request;
      - the current customer must be registered and authenticated;
      - it is the profile of the current customer;
      - and the current protocol is HTTPS.


    **Returns:**
    - the tax ID value


---

### getTaxIDMasked()
- getTaxIDMasked(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the masked value of the tax ID.

    **Returns:**
    - the masked value of the tax ID


---

### getTaxIDType()
- getTaxIDType(): [EnumValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.EnumValue.md)
  - : Returns the tax ID type.

    **Returns:**
    - the tax ID type


---

### getTitle()
- getTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the customer's title, such as "Mrs" or "Mr".

    **Returns:**
    - the customer's title.


---

### getWallet()
- getWallet(): [Wallet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Wallet.md)
  - : Returns the wallet of this customer.

    **Returns:**
    - the wallet of this customer.


---

### isEmailVerified()
- isEmailVerified(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns whether the customer's email has been verified.
      
      
      This is a read-only field. The field value cannot be set externally and will be set in platform based on
      following rules:
      
      
      
      - If the Email Verification Site Preference under LoginPreferences is disabled: the value for this field will  always be NULL;
      - If the Email Verification Site Preference under LoginPreferences is enabled:  
        - If the incoming email value is the same as existing email and email was previously verified, the value for    this field will remain unchanged as TRUE;
        - If the incoming email value is the same as existing email and email was not previously verified, the value    for this field will remain unchanged as FALSE;
        - If the incoming email value is not the same as existing email, the value for this field will be set to FALSE    no matter the previous state;


    **Returns:**
    - true if the email is verified, false if not verified, or null if the verification status has not been set.


---

### isFemale()
- isFemale(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates that the customer is female when set to true.

    **Returns:**
    - true if the customer is a female, false otherwise.


---

### isMale()
- isMale(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates that the customer is male when set to true.

    **Returns:**
    - true if the customer is a male, false otherwise.


---

### setBirthday(Date)
- setBirthday(aValue: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the customer's birthday as a date.

    **Parameters:**
    - aValue - the customer's birthday as a date.


---

### setCompanyName(String)
- setCompanyName(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's company name.

    **Parameters:**
    - aValue - the customer's company name.


---

### setEmail(String)
- setEmail(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's email address.

    **Parameters:**
    - aValue - the customer's email address.


---

### setFax(String)
- setFax(number: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the fax number to use for the customer.
      The length is restricted to 32 characters.


    **Parameters:**
    - number - the fax number to use for the customer.


---

### setFirstName(String)
- setFirstName(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's first name.

    **Parameters:**
    - aValue - the customer's first name.


---

### setGender(Number)
- setGender(aValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the customer's gender.

    **Parameters:**
    - aValue - the customer's gender.


---

### setJobTitle(String)
- setJobTitle(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's job title.

    **Parameters:**
    - aValue - the customer's job title.


---

### setLastName(String)
- setLastName(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's last name.

    **Parameters:**
    - aValue - the customer's last name.


---

### setPhoneBusiness(String)
- setPhoneBusiness(number: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the business phone number to use for the customer.
      The length is restricted to 32 characters.


    **Parameters:**
    - number - the business phone number to use for the customer.


---

### setPhoneHome(String)
- setPhoneHome(number: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the phone number to use for the customer.
      The length is restricted to 32 characters.


    **Parameters:**
    - number - the phone number to use for the customer.


---

### setPhoneMobile(String)
- setPhoneMobile(number: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the mobile phone number to use for the customer.
      The length is restricted to 32 characters.


    **Parameters:**
    - number - the mobile phone number to use for the customer.


---

### setPreferredLocale(String)
- setPreferredLocale(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's preferred locale.

    **Parameters:**
    - aValue - the customer's preferred locale.


---

### setPreferredStoreId(String)
- setPreferredStoreId(storeId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the preferred store ID for the current site. Null or an empty string clears that site's value.
      The ID is stored without checking whether the store exists or belongs to the current site.
      Clearing the value leaves the site without a preferred store;
      it does not inherit a value from another context.


    **Parameters:**
    - storeId - the preferred store ID, or null or an empty string to clear the current site's value

    **Throws:**
    - IllegalArgumentException - if there is no current site or the ID exceeds 256 characters


---

### setSaluation(String)
- ~~setSaluation(salutation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Sets the salutation to use for the customer.

    **Parameters:**
    - salutation - the salutation to use for the customer.

    **Deprecated:**
**warning:** Use [setSalutation(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Profile.md#setsalutationstring)

---

### setSalutation(String)
- setSalutation(salutation: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the salutation to use for the customer.

    **Parameters:**
    - salutation - the salutation to use for the customer.


---

### setSecondName(String)
- setSecondName(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's second name.

    **Parameters:**
    - aValue - the customer's second name.


---

### setSuffix(String)
- setSuffix(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the the customer's suffix.

    **Parameters:**
    - aValue - the customer's suffix.


---

### setTaxID(String)
- setTaxID(taxID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the tax ID value. The value can be set if the current context
      allows write access.
      The current context allows write access if the currently
      logged in user owns this profile and the connection is secured.


    **Parameters:**
    - taxID - the tax ID value to set


---

### setTaxIDType(String)
- setTaxIDType(taxIdType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the tax ID type.

    **Parameters:**
    - taxIdType - the tax ID type to set


---

### setTitle(String)
- setTitle(aValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the customer's title.

    **Parameters:**
    - aValue - the customer's title.


---


