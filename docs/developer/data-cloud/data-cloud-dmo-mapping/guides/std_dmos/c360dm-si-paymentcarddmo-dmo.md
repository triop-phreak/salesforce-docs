---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 920eea2afc7d547b998168f98865a071aec4cfb15084ba0043b42a92f494bbac
title: Payment Card DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentcarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentcarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11dc9a2e62e320ec8260f3c36d9ebaa8c9fa29030dbd4e96d7f85b95d0825b9
products:
  - Data 360
---
# Payment Card DMO

## Object Properties

**Object API Name:** `ssot__PaymentCard__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BillToStateProvinceId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [BankIdentificationNumber](#bankidentificationnumber)
- [BillToCity](#billtocity)
- [BillToCountryID](#billtocountryid)
- [BillToFirstName](#billtofirstname)
- [BillToLastName](#billtolastname)
- [BillToPostalCode](#billtopostalcode)
- [BillToStateProvinceId](#billtostateprovinceid)
- [BillToStreet](#billtostreet)
- [BillToStreet2](#billtostreet2)
- [CardHolderName](#cardholdername)
- [CardOwnershipType](#cardownershiptype)
- [CardToken](#cardtoken)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompanyName](#companyname)
- [CreditCardExpired](#creditcardexpired)
- [CurrencyIsoCode](#currencyisocode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DerivedCardTypeCode](#derivedcardtypecode)
- [ExpirationMonth](#expirationmonth)
- [ExpirationYear](#expirationyear)
- [ExpiryDate](#expirydate)
- [FormatType](#formattype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IssueDate](#issuedate)
- [IssueNumber](#issuenumber)
- [KQ_BillToStateProvinceId](#kq_billtostateprovinceid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProductId](#kq_productid)
- [MaskedNumber](#maskednumber)
- [Name](#name)
- [NumberLastDigits](#numberlastdigits)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PaymentCardType](#paymentcardtype)
- [PaymentMethodId](#paymentmethodid)
- [PaymentNetworkType](#paymentnetworktype)
- [ProductId](#productid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [Status](#status)
- [Type](#type)
- [ValidFromMonthText](#validfrommonthtext)
- [ValidFromYearText](#validfromyeartext)

### BankIdentificationNumber

- **Field API Name:** `ssot__BankIdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** Usually the first 4 digits of a card number and is the Bank Identification Number.

### BillToCity

- **Field API Name:** `ssot__BillToCity__c`
- **Data Type:** TEXT
- **Description:** City name of the address of the person to be billed.

### BillToCountryID

- **Field API Name:** `ssot__BillToCountryID__c`
- **Data Type:** TEXT
- **Description:** Country Code of the address of the person to be billed.

### BillToFirstName

- **Field API Name:** `ssot__BillToFirstName__c`
- **Data Type:** TEXT
- **Description:** First or given name of the person to be billed.

### BillToLastName

- **Field API Name:** `ssot__BillToLastName__c`
- **Data Type:** TEXT
- **Description:** Last or family name of the person to be billed.

### BillToPostalCode

- **Field API Name:** `ssot__BillToPostalCode__c`
- **Data Type:** TEXT
- **Description:** Postal code of the address of the person to be billed.

### BillToStateProvinceId

- **Field API Name:** `ssot__BillToStateProvinceId__c`
- **Data Type:** TEXT
- **Description:** State or Province name of the address of the person to be billed.

### BillToStreet

- **Field API Name:** `ssot__BillToStreet__c`
- **Data Type:** TEXT
- **Description:** First line of street address of the person to be billed.

### BillToStreet2

- **Field API Name:** `ssot__BillToStreet2__c`
- **Data Type:** TEXT
- **Description:** Second line of street address of the person to be billed.

### CardHolderName

- **Field API Name:** `ssot__CardHolderName__c`
- **Data Type:** TEXT
- **Description:** The full name of the person to whom the card was issued, as shown on the card.

### CardOwnershipType

- **Field API Name:** `ssot__CardOwnershipType__c`
- **Data Type:** TEXT
- **Description:** Represents If the card is Primary, Secondary or Authorised.

### CardToken

- **Field API Name:** `ssot__CardToken__c`
- **Data Type:** TEXT
- **Description:** A number or value generated by the issuer that serves as a proxy for the actual payment card number.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** Name of a company which employs the bill-to card user.

### CreditCardExpired

- **Field API Name:** `ssot__CreditCardExpired__c`
- **Data Type:** TEXT
- **Description:** True if the payment card has expired.

### CurrencyIsoCode

- **Field API Name:** `CurrencyIsoCode__c`
- **Data Type:** TEXT
- **Description:** 3-character ISO currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DerivedCardTypeCode

- **Field API Name:** `ssot__DerivedCardTypeCode__c`
- **Data Type:** TEXT
- **Description:** Stores values similar to Payment Card Type, but is determined by application logic using the Card BIN.

### ExpirationMonth

- **Field API Name:** `ssot__ExpirationMonth__c`
- **Data Type:** TEXT
- **Description:** The month of the payment card expiration date.

### ExpirationYear

- **Field API Name:** `ssot__ExpirationYear__c`
- **Data Type:** TEXT
- **Description:** The year of the payment card expiration date.

### ExpiryDate

- **Field API Name:** `ExpiryDate__c`
- **Data Type:** DATEONLY
- **Description:** Expiry date of the card.

### FormatType

- **Field API Name:** `FormatType__c`
- **Data Type:** TEXT
- **Description:** Physical format of the issued card.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PaymentCard record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Boolean flag to represent if the card is Active or not.

### IssueDate

- **Field API Name:** `IssueDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the card was issued to the cardholder.

### IssueNumber

- **Field API Name:** `ssot__IssueNumber__c`
- **Data Type:** TEXT
- **Description:** A 3 or 4-digit number printed on the back of the payment card.

### KQ_BillToStateProvinceId

- **Field API Name:** `KQ_BillToStateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BillToStateProvinceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### MaskedNumber

- **Field API Name:** `ssot__MaskedNumber__c`
- **Data Type:** TEXT
- **Description:** The complete payment credit card number, in masked format.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the payment method.

### NumberLastDigits

- **Field API Name:** `ssot__NumberLastDigits__c`
- **Data Type:** TEXT
- **Description:** The last 4 digits of the payment card number, in clear text.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of the record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the owner record.

### PaymentCardType

- **Field API Name:** `ssot__PaymentCardType__c`
- **Data Type:** TEXT
- **Description:** Defines a list of approved Payment Card Types ( Visa, Mastercard).

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** A means by which a buyer compensates a seller for a purchased good or service.

### PaymentNetworkType

- **Field API Name:** `PaymentNetworkType__c`
- **Data Type:** TEXT
- **Description:** Payment network associated with the card.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** Financial product associated with this issued card.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** External ID assigned by the source system.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Current lifecycle status of the issued card.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Classification of the issued card type.

### ValidFromMonthText

- **Field API Name:** `ValidFromMonthText__c`
- **Data Type:** TEXT
- **Description:** Month from which the card is valid.

### ValidFromYearText

- **Field API Name:** `ValidFromYearText__c`
- **Data Type:** TEXT
- **Description:** Year from which the card is valid.
