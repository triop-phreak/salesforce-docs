---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b752967b3f9bc08c918561f052497b41d373b45f282c325cd1c841fd51e63cd3
title: Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15e850ee4016ad207ececd7922d0abaf12dc84d582d7da82da9c57cf21e05ad
products:
  - Data 360
---
# Account DMO

How the party want to interact with your enterprise e.g. have multiple billing or service accounts, can be hierarchical in nature and normally one particular business unit within the company owns the account.

## Object Properties

**Object API Name:** `ssot__Account__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BillContactAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **FaxPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ShippingAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **SalesPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ShippingPhoneid** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **AutoPaymentMethodId** has a FOREIGNKEY relationship with the [Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PrimarySalesRepId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AutoPaymentMethodId** has a FOREIGNKEY relationship with the [Voucher DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **OrderDeliveryMethodId** has a FOREIGNKEY relationship with the [Order Delivery Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-orderdeliverymethoddmo-dmo.md) `Id` field.
- **ShippingEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ShippingContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **PrimarySalesContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ParentAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountBusinessType](#accountbusinesstype)
- [AccountId](#accountid)
- [AccountOwnershipType](#accountownershiptype)
- [AccountPriority](#accountpriority)
- [AccountRatingType](#accountratingtype)
- [AccountSegmentType](#accountsegmenttype)
- [AccountServiceEntitlements](#accountserviceentitlements)
- [AccountSource](#accountsource)
- [AccountType](#accounttype)
- [AccountTypeId](#accounttypeid)
- [AccountWebsiteURL](#accountwebsiteurl)
- [AlternateName](#alternatename)
- [AnnualRevenueAmount](#annualrevenueamount)
- [AssignTerritoryFlag](#assignterritoryflag)
- [AutoPayEnabledFlag](#autopayenabledflag)
- [AutoPaymentAmount](#autopaymentamount)
- [AutoPaymentAmountCurrency](#autopaymentamountcurrency)
- [AutoPaymentMethodId](#autopaymentmethodid)
- [BalanceAmount](#balanceamount)
- [BalanceAmountCurrency](#balanceamountcurrency)
- [BalanceAmountLimit](#balanceamountlimit)
- [BalanceAmountLimitCurrency](#balanceamountlimitcurrency)
- [BalanceUnitOfMeasureCurrencyId](#balanceunitofmeasurecurrencyid)
- [BalanceUnitOfMeasureId](#balanceunitofmeasureid)
- [BillContactAddressId](#billcontactaddressid)
- [BillDeliveryMethodId](#billdeliverymethodid)
- [BillFrequency](#billfrequency)
- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointAddressId](#contactpointaddressid)
- [ContactPointAppId](#contactpointappid)
- [ContactPointEmailId](#contactpointemailid)
- [ContactPointLocationId](#contactpointlocationid)
- [ContactPointPhoneId](#contactpointphoneid)
- [ContactPointSocialId](#contactpointsocialid)
- [CreatedDate](#createddate)
- [CreditLimitAmount](#creditlimitamount)
- [CreditRatingType](#creditratingtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultFreightTermsId](#defaultfreighttermsid)
- [DefaultPriceBookId](#defaultpricebookid)
- [Description](#description)
- [EffectiveDate](#effectivedate)
- [EmployeeCount](#employeecount)
- [EndDate](#enddate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FaxPhoneId](#faxphoneid)
- [FixedFundingOverdrawPercent](#fixedfundingoverdrawpercent)
- [GeneralLedgerAccountId](#generalledgeraccountid)
- [GroupIncome](#groupincome)
- [GroupSize](#groupsize)
- [HoldStatusReasonId](#holdstatusreasonid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsCreditBlocked](#iscreditblocked)
- [IsCustomer](#iscustomer)
- [IsIndividual](#isindividual)
- [isInternal](#isinternal)
- [isPartner](#ispartner)
- [isSeller](#isseller)
- [isSupplier](#issupplier)
- [KQ_AutoPaymentMethodId](#kq_autopaymentmethodid)
- [KQ_BillContactAddressId](#kq_billcontactaddressid)
- [KQ_FaxPhoneId](#kq_faxphoneid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [KQ_OrderDeliveryMethodId](#kq_orderdeliverymethodid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentAccountId](#kq_parentaccountid)
- [KQ_PartyId](#kq_partyid)
- [KQ_PrimarySalesContactPointId](#kq_primarysalescontactpointid)
- [KQ_PrimarySalesRepId](#kq_primarysalesrepid)
- [KQ_SalesPhoneId](#kq_salesphoneid)
- [KQ_ShippingAddressId](#kq_shippingaddressid)
- [KQ_ShippingContactId](#kq_shippingcontactid)
- [KQ_ShippingEmailId](#kq_shippingemailid)
- [KQ_ShippingPhoneid](#kq_shippingphoneid)
- [LastActivityDate](#lastactivitydate)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastVisitDate](#lastvisitdate)
- [Name](#name)
- [NextInteractionDate](#nextinteractiondate)
- [NextReviewDate](#nextreviewdate)
- [NinetyDayBalanceAmount](#ninetydaybalanceamount)
- [NinetyDayBalanceAmountCurrency](#ninetydaybalanceamountcurrency)
- [Number](#number)
- [OperatingHoursId](#operatinghoursid)
- [OrderDeliveryMethodId](#orderdeliverymethodid)
- [OrganizationId](#organizationid)
- [OwnerId](#ownerid)
- [ParentAccountId](#parentaccountid)
- [PartyId](#partyid)
- [PartyObject](#partyobject)
- [PartyRoleId](#partyroleid)
- [PartyWebAddressId](#partywebaddressid)
- [PaymentTerm](#paymentterm)
- [PaymentTermId](#paymenttermid)
- [PrimaryIndustry](#primaryindustry)
- [PrimarySalesContactPointId](#primarysalescontactpointid)
- [PrimarySalesRepId](#primarysalesrepid)
- [ProfileImageUrl](#profileimageurl)
- [RateBasedFundingOverdrawPercent](#ratebasedfundingoverdrawpercent)
- [RecordType](#recordtype)
- [ReviewFrequencyText](#reviewfrequencytext)
- [SalesPhoneId](#salesphoneid)
- [ShippingAddressId](#shippingaddressid)
- [ShippingContactId](#shippingcontactid)
- [ShippingEmailId](#shippingemailid)
- [ShippingPhoneid](#shippingphoneid)
- [SixtyDayBalanceAmount](#sixtydaybalanceamount)
- [SixtyDayBalanceAmountCurrency](#sixtydaybalanceamountcurrency)
- [SLAExpirationDate](#slaexpirationdate)
- [SLATypeId](#slatypeid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [TaxPaymentJurisdictionCode](#taxpaymentjurisdictioncode)
- [ThirtyDayBalanceAmount](#thirtydaybalanceamount)
- [ThirtyDayBalanceAmountCurrency](#thirtydaybalanceamountcurrency)
- [TradeClassificationType](#tradeclassificationtype)
- [UseAsBillingAccount](#useasbillingaccount)
- [UseAsSalesAccount](#useassalesaccount)
- [UseAsServiceAccount](#useasserviceaccount)
- [UseAsShippingAccount](#useasshippingaccount)
- [WebsiteAddr](#websiteaddr)

### AccountBusinessType

- **Field API Name:** `ssot__AccountBusinessType__c`
- **Data Type:** TEXT
- **Description:** The primary business purpose or kinds of transactions the Account is used for. Possible values include Charge Account, Rebate Account, and Rental Account.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### AccountOwnershipType

- **Field API Name:** `ssot__AccountOwnershipType__c`
- **Data Type:** TEXT
- **Description:** The Ownership type of the Account. Possible values include Private, Public, and Subsidiary.

### AccountPriority

- **Field API Name:** `ssot__AccountPriority__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Account Priority Record. The priority level helps classify accounts based on their importance. Possible values include A-Priority, B-Priority, and C-Priority.

### AccountRatingType

- **Field API Name:** `ssot__AccountRatingType__c`
- **Data Type:** TEXT
- **Description:** The account's prospect rating. Possible values include Hot, Warm, and Cold.

### AccountSegmentType

- **Field API Name:** `ssot__AccountSegmentType__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Account Segment Type record, which is the type of grouping applied to accounts (such as stores) based on business logic.

### AccountServiceEntitlements

- **Field API Name:** `ssot__AccountServiceEntitlements__c`
- **Data Type:** TEXT
- **Description:** Service entitlements associated with the account, such as support levels or contracted services.

### AccountSource

- **Field API Name:** `ssot__AccountSource__c`
- **Data Type:** TEXT
- **Description:** The source of the account record. For example, Advertisement or Trade Show. The source is selected from a picklist of available values, which are set by an administrator. Each picklist value can have up to 40 characters.

### AccountType

- **Field API Name:** `ssot__AccountType__c`
- **Data Type:** TEXT
- **Description:** The type of account, for example, Customer, Competitor, or Partner. Maximum size is 36 characters.

### AccountTypeId

- **Field API Name:** `ssot__AccountTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountWebsiteURL

- **Field API Name:** `ssot__AccountWebsiteURL__c`
- **Data Type:** TEXT
- **Description:** The website of the account.

### AlternateName

- **Field API Name:** `ssot__AlternateName__c`
- **Data Type:** TEXT
- **Description:** The alternate name of the account.

### AnnualRevenueAmount

- **Field API Name:** `ssot__AnnualRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The estimated annual revenue of the account.

### AssignTerritoryFlag

- **Field API Name:** `ssot__AssignTerritoryFlag__c`
- **Data Type:** TEXT
- **Description:** Whether the account reached a state where it must be assigned a territory.

### AutoPayEnabledFlag

- **Field API Name:** `ssot__AutoPayEnabledFlag__c`
- **Data Type:** TEXT
- **Description:** Whether Auto Pay is enabled for the customer.

### AutoPaymentAmount

- **Field API Name:** `ssot__AutoPaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount to be automatically paid next time.

### AutoPaymentAmountCurrency

- **Field API Name:** `ssot__AutoPaymentAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the auto payment amount currency.

### AutoPaymentMethodId

- **Field API Name:** `ssot__AutoPaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** The payment instrument to be used. Possible values include paypal, credit card, and bank acc.

### BalanceAmount

- **Field API Name:** `ssot__BalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The balance amount. Possible values include 100 points, 3 miles, and 6 visits.

### BalanceAmountCurrency

- **Field API Name:** `ssot__BalanceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the balance amount currency.

### BalanceAmountLimit

- **Field API Name:** `ssot__BalanceAmountLimit__c`
- **Data Type:** DOUBLE
- **Description:** The maximum balance allowed before usage action is taken. Sometimes referred to as the credit limit.

### BalanceAmountLimitCurrency

- **Field API Name:** `ssot__BalanceAmountLimitCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the balance amount limit currency.

### BalanceUnitOfMeasureCurrencyId

- **Field API Name:** `ssot__BalanceUnitOfMeasureCurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BalanceUnitOfMeasureId

- **Field API Name:** `ssot__BalanceUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillContactAddressId

- **Field API Name:** `ssot__BillContactAddressId__c`
- **Data Type:** TEXT
- **Description:** The contact point billing address, if applicable.

### BillDeliveryMethodId

- **Field API Name:** `ssot__BillDeliveryMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillFrequency

- **Field API Name:** `ssot__BillFrequency__c`
- **Data Type:** TEXT
- **Description:** How often to bill the contact, for example, monthly.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which the Account record belongs.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointAddressId

- **Field API Name:** `ssot__ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointAppId

- **Field API Name:** `ssot__ContactPointAppId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointEmailId

- **Field API Name:** `ssot__ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** The primary email address of the account.

### ContactPointLocationId

- **Field API Name:** `ssot__ContactPointLocationId__c`
- **Data Type:** TEXT
- **Description:** The primary location of the Account.

### ContactPointPhoneId

- **Field API Name:** `ssot__ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointSocialId

- **Field API Name:** `ssot__ContactPointSocialId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreditLimitAmount

- **Field API Name:** `ssot__CreditLimitAmount__c`
- **Data Type:** DOUBLE
- **Description:** The overall credit limit of the account.

### CreditRatingType

- **Field API Name:** `ssot__CreditRatingType__c`
- **Data Type:** TEXT
- **Description:** The credit rating of the account. Possible values are A, B, and C.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultFreightTermsId

- **Field API Name:** `ssot__DefaultFreightTermsId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultPriceBookId

- **Field API Name:** `ssot__DefaultPriceBookId__c`
- **Data Type:** TEXT
- **Description:** The standard price book for the customer.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Text description of the account. Limited to 32, 000 KB.

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective date.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** Total number of employees working at the company represented by this account. Label is Employees. Maximum size is 8 digits.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The system where the ExternalRecordId was assigned.

### FaxPhoneId

- **Field API Name:** `ssot__FaxPhoneId__c`
- **Data Type:** TEXT
- **Description:** The fax number of the account.

### FixedFundingOverdrawPercent

- **Field API Name:** `ssot__FixedFundingOverdrawPercent__c`
- **Data Type:** DOUBLE
- **Description:** The overdraw allowance percentage for fixed funding.

### GeneralLedgerAccountId

- **Field API Name:** `ssot__GeneralLedgerAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GroupIncome

- **Field API Name:** `ssot__GroupIncome__c`
- **Data Type:** DOUBLE
- **Description:** The total income for accounts of type Household or Group Party.

### GroupSize

- **Field API Name:** `ssot__GroupSize__c`
- **Data Type:** DOUBLE
- **Description:** The size of the group for accounts of type Household or Group Party.

### HoldStatusReasonId

- **Field API Name:** `ssot__HoldStatusReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the Account record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A person. The PartyId field is used in Data Cloud to refer to an Individual. Its label is Individual Party due to existing use of that field for the individual.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the patient's record is in active use. The field is used primarily in Healthcare scenarios.

### IsCreditBlocked

- **Field API Name:** `ssot__IsCreditBlocked__c`
- **Data Type:** TEXT
- **Description:** Whether the status of the account's credit role is blocked (true) or unblocked (false).

### IsCustomer

- **Field API Name:** `ssot__IsCustomer__c`
- **Data Type:** TEXT
- **Description:** Whether the Organization or Individual to which the Account belongs is a customer of your organization (true) or not (false).

### IsIndividual

- **Field API Name:** `IsIndividual__c`
- **Data Type:** TEXT
- **Description:** Whether the Account represents an individual, such as a person account, rather than an organization (true) or not (false).

### isInternal

- **Field API Name:** `ssot__isInternal__c`
- **Data Type:** TEXT
- **Description:** Whether the Account represents an Organization within the company that's running the Salesforce instance (true) or not (false).

### isPartner

- **Field API Name:** `ssot__isPartner__c`
- **Data Type:** TEXT
- **Description:** Whether the Account represents an external Partner-type business relationship to the company that's running the Salesforce instance (true) or not (false).

### isSeller

- **Field API Name:** `ssot__isSeller__c`
- **Data Type:** TEXT
- **Description:** Whether the Organization or Individual the Account belongs to is a seller to your organization (true) or not (false).

### isSupplier

- **Field API Name:** `ssot__isSupplier__c`
- **Data Type:** TEXT
- **Description:** Whether the Organization or Individual the Account belongs to is a supplier to your organization (true) or not (false).

### KQ_AutoPaymentMethodId

- **Field API Name:** `KQ_AutoPaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AutoPaymentMethodId

### KQ_BillContactAddressId

- **Field API Name:** `KQ_BillContactAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BillContactAddressId

### KQ_FaxPhoneId

- **Field API Name:** `KQ_FaxPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FaxPhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### KQ_OrderDeliveryMethodId

- **Field API Name:** `KQ_OrderDeliveryMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OrderDeliveryMethodId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentAccountId

- **Field API Name:** `KQ_ParentAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAccountId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PrimarySalesContactPointId

- **Field API Name:** `KQ_PrimarySalesContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimarySalesContactPointId

### KQ_PrimarySalesRepId

- **Field API Name:** `KQ_PrimarySalesRepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimarySalesRepId

### KQ_SalesPhoneId

- **Field API Name:** `KQ_SalesPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesPhoneId

### KQ_ShippingAddressId

- **Field API Name:** `KQ_ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingAddressId

### KQ_ShippingContactId

- **Field API Name:** `KQ_ShippingContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingContactId

### KQ_ShippingEmailId

- **Field API Name:** `KQ_ShippingEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingEmailId

### KQ_ShippingPhoneid

- **Field API Name:** `KQ_ShippingPhoneid__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingPhoneid

### LastActivityDate

- **Field API Name:** `ssot__LastActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last activity date.

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified the record.

### LastVisitDate

- **Field API Name:** `ssot__LastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the last customer physical visit was made by a sales representative.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Label isAccount Name. Name of the account. Maximum size is 255 characters. If the account has a record type of Person Account: - This value is the concatenation of the FirstName, MiddleName, LastName, and Suffix of the associated person contact. - You can't modify this value.

### NextInteractionDate

- **Field API Name:** `ssot__NextInteractionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the next interaction date.

### NextReviewDate

- **Field API Name:** `ssot__NextReviewDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the next review date.

### NinetyDayBalanceAmount

- **Field API Name:** `ssot__NinetyDayBalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Account Balance from 90 days ago.

### NinetyDayBalanceAmountCurrency

- **Field API Name:** `ssot__NinetyDayBalanceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ninety day balance amount currency.

### Number

- **Field API Name:** `ssot__Number__c`
- **Data Type:** TEXT
- **Description:** Numeric identifier associated with the account record.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** The operating hours associated with the account. Available only if Field Service is enabled.

### OrderDeliveryMethodId

- **Field API Name:** `ssot__OrderDeliveryMethodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OrganizationId

- **Field API Name:** `ssot__OrganizationId__c`
- **Data Type:** TEXT
- **Description:** A company with which business is or is intended to be done, for example, Northern Trail Outfitters USA. The value can also be at a lower level within a company, for example, Northern Trail Outfitters: Calfornia USA.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who currently owns this account. Default value is the user logged in to the API to perform the create.

### ParentAccountId

- **Field API Name:** `ssot__ParentAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent object, if any. This is a One to One (1:1) relationship field. Accounts is the relationship name and Account is the referenced object. Maximum size is 36 characters.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A person with whom the account is used for business relationships.

### PartyObject

- **Field API Name:** `ssot__PartyObject__c`
- **Data Type:** TEXT
- **Description:** The type of entity referenced by Party Id. Possible values are Party, Individual, and Organization.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyWebAddressId

- **Field API Name:** `ssot__PartyWebAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PaymentTerm

- **Field API Name:** `ssot__PaymentTerm__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment term.

### PaymentTermId

- **Field API Name:** `ssot__PaymentTermId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryIndustry

- **Field API Name:** `ssot__PrimaryIndustry__c`
- **Data Type:** TEXT
- **Description:** The primary line of business or production the Account's organization is engaged in. Maximum size is 40 characters.

### PrimarySalesContactPointId

- **Field API Name:** `ssot__PrimarySalesContactPointId__c`
- **Data Type:** TEXT
- **Description:** The best way to communicate with the customer for Sales purpose.

### PrimarySalesRepId

- **Field API Name:** `ssot__PrimarySalesRepId__c`
- **Data Type:** TEXT
- **Description:** The primary sales rep who currently owns the account. The field encourages security.

### ProfileImageUrl

- **Field API Name:** `ssot__ProfileImageUrl__c`
- **Data Type:** TEXT
- **Description:** The Account's social network profile image.

### RateBasedFundingOverdrawPercent

- **Field API Name:** `ssot__RateBasedFundingOverdrawPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage for the Account's Rate-Based Funding overdraw allowance.

### RecordType

- **Field API Name:** `ssot__RecordType__c`
- **Data Type:** TEXT
- **Description:** Type classification of the account record, used to differentiate account categories or business processes.

### ReviewFrequencyText

- **Field API Name:** `ssot__ReviewFrequencyText__c`
- **Data Type:** TEXT
- **Description:** The text content for the review frequency of the account. Maximum size is 255 characters.

### SalesPhoneId

- **Field API Name:** `ssot__SalesPhoneId__c`
- **Data Type:** TEXT
- **Description:** The phone number of the account.

### ShippingAddressId

- **Field API Name:** `ssot__ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** The shipping address of the account, if applicable.

### ShippingContactId

- **Field API Name:** `ssot__ShippingContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShippingEmailId

- **Field API Name:** `ssot__ShippingEmailId__c`
- **Data Type:** TEXT
- **Description:** The email address to use for shipping inquiries.

### ShippingPhoneid

- **Field API Name:** `ssot__ShippingPhoneid__c`
- **Data Type:** TEXT
- **Description:** The phone number to use for shipping inquiries.

### SixtyDayBalanceAmount

- **Field API Name:** `ssot__SixtyDayBalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Account Balance from 60 days ago.

### SixtyDayBalanceAmountCurrency

- **Field API Name:** `ssot__SixtyDayBalanceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sixty day balance amount currency.

### SLAExpirationDate

- **Field API Name:** `ssot__SLAExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the slaexpiration date.

### SLATypeId

- **Field API Name:** `ssot__SLATypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the system the request was sourced from.

### SourceSystemModifiedDateTime

- **Field API Name:** `ssot__SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp of the most recent update from the source system.

### TaxPaymentJurisdictionCode

- **Field API Name:** `ssot__TaxPaymentJurisdictionCode__c`
- **Data Type:** TEXT
- **Description:** The jurisdiction code of the location at which taxes are to be paid.

### ThirtyDayBalanceAmount

- **Field API Name:** `ssot__ThirtyDayBalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Account Balance from 30 days ago.

### ThirtyDayBalanceAmountCurrency

- **Field API Name:** `ssot__ThirtyDayBalanceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the thirty day balance amount currency.

### TradeClassificationType

- **Field API Name:** `ssot__TradeClassificationType__c`
- **Data Type:** TEXT
- **Description:** The classification of the trade the account business deals in. Possible values include Supermarket, Drugstore, Restaurant, Hypermarket, Department, and Grocery.

### UseAsBillingAccount

- **Field API Name:** `ssot__UseAsBillingAccount__c`
- **Data Type:** TEXT
- **Description:** Whether the account is used for billing purposes.

### UseAsSalesAccount

- **Field API Name:** `ssot__UseAsSalesAccount__c`
- **Data Type:** TEXT
- **Description:** Whether the account is used for sales purposes.

### UseAsServiceAccount

- **Field API Name:** `ssot__UseAsServiceAccount__c`
- **Data Type:** TEXT
- **Description:** Whether the account is used for service purposes.

### UseAsShippingAccount

- **Field API Name:** `ssot__UseAsShippingAccount__c`
- **Data Type:** TEXT
- **Description:** Whether the account is used for shipping purposes.

### WebsiteAddr

- **Field API Name:** `ssot__WebsiteAddr__c`
- **Data Type:** TEXT
- **Description:** The website of the account. Maximum of 255 characters.
