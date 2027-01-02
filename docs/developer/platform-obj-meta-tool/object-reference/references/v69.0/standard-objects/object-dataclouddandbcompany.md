---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f10f0495c88c2f91845d2c75837ada707e863ce9c140bb824b863e8a48bb07ff
title: DatacloudDandBCompany
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dataclouddandbcompany.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataclouddandbcompany.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f4a8856f79311d7fc75c14d8574fda6085d0d72d9c49020a0b17218ec91b05e
products:
  - Salesforce Platform
---

# DatacloudDandBCompany

Represents a set of read-only fields that are used to return D&B company data from Data.com API calls.

## Version

Introduced in API version 30.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### City

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the city where the company is physically located.

### CompanyCurrencyIsoCode

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The code used to represent a company’s local currency. This data is provided by the International Organization for Standardization (ISO) and is based on their three-letter currency codes. For example, USD is the ISO code for United States Dollar.

### CompanyId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** A unique numeric identifier for a company.

### Country

- **Type:** string
- **Properties:** Nillable
- **Description:** The country where a company is physically located.

### CountryAccessCode

- **Type:** string
- **Properties:** Nillable
- **Description:** The required code for international calls.

### CurrencyCode

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The currency in which the company’s sales volume is expressed.

### Description

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of the company, which may include information about its history, its products and services, and its influence on a particular industry.

### DomesticUltimateBusinessName

- **Type:** string
- **Properties:** Nillable
- **Description:** The primary name of the Domestic Ultimate, which is the highest ranking subsidiary, specified by country, within an organization’s corporate structure.

### DomesticUltimateDunsNumber

- **Type:** string
- **Properties:** Nillable
- **Description:** The D-U-N-S number for the Domestic Ultimate, which is the highest-ranking subsidiary, specified by country, within an organization’s corporate structure.

### DunsNumber

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The Data Universal Numbering System (D-U-N-S) number is a unique, nine-digit number assigned to every business location in the Dun & Bradstreet database that has a unique, separate, and distinct operation. D-U-N-S numbers are used by industries and organizations around the world as a global standard for business identification and tracking.

### EmployeeQuantityGrowthRate

- **Type:** double
- **Properties:** Nillable
- **Description:** The yearly growth rate of the number of employees in a company expressed as a decimal percentage. The data includes the total employee growth rate for the past two years.

### EmployeesHere

- **Type:** double
- **Properties:** Nillable
- **Description:** The number of employees at a specified location, such as a branch location.

### EmployeesHereReliability

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The reliability of the `EmployeesHere` figure. A blank value indicates this data is unavailable.
- **Possible values:**
  - **Actual number**
  - **Low**
  - **Estimated (for all records)**
  - **Modeled (for non-US records)**

### EmployeesTotal

- **Type:** double
- **Properties:** Nillable
- **Description:** The total number of employees in the company, including all subsidiary and branch locations. This data is available only on records that have a value of `Headquarters/Parent` in the `LocationStatus` field.

### EmployeesTotalReliability

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The reliability of the `EmployeesTotal` figure. A blank value indicates this data is unavailable.
- **Possible values:**
  - **Actual number**
  - **Low**
  - **Estimated (for all records)**
  - **Modeled (for non-US records)**

### ExternalId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** A system generated numeric identification.

### FamilyMembers

- **Type:** int
- **Properties:** Nillable
- **Description:** The total number of family members, worldwide, within an organization, including the Global Ultimate, its subsidiaries (if any), and its branches (if any).

### Fax

- **Type:** phone
- **Properties:** Nillable
- **Description:** The company’s facsimile number.

### FifthNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** A NAICS code that’s used to further classify an organization by industry.

### FifthNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding NAICS code.

### FifthSic

- **Type:** string
- **Properties:** Nillable
- **Description:** A Standard Industrial Classification (SIC) code that’s used to further classify an organization by industry.

### FifthSic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** An additional SIC code used to further classify an organization by industry. Maximum size is 8 characters.

### FifthSic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### FifthSicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### FipsMsaCode

- **Type:** string
- **Properties:** Nillable
- **Description:** The Federal Information Processing Standards (FIPS) and the Metropolitan Statistical Area (MSA) codes identify the organization’s location. The MSA codes are defined by the US Office of Management and Budget.

### FipsMsaDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s FIPS MSA code.

### FortuneRank

- **Type:** int
- **Properties:** Defaulted on create, Group, Nillable
- **Description:** The numeric value of the company’s Fortune 1000 ranking. A null or blank value means that the company isn’t ranked as a Fortune 1000 company.

### FourthNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** A NAICS code used to further classify an organization by industry.

### FourthNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding NAICS code.

### FourthSic

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A SIC code used to further classify an organization by industry.

### FourthSic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** An additional SIC code used to further classify an organization by industry. Maximum size is 8 characters.

### FourthSic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### FourthSicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### GeoCodeAccuracy

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address.
- **Possible values:**
  - **Rooftop level**
  - **Street level**
  - **Block level**
  - **Census tract level**
  - **Mailing address level**
  - **ZIP code level**
  - **Geocode could not be assigned**
  - **Places the address in the correct city**
  - **Not matched**
  - **State or Province Centroid**
  - **Street intersection**
  - **PO BOX location**
  - **Non-US rooftop accuracy**
  - **County Centroid**
  - **Sub Locality-Street Level**
  - **Locality Centroid**

### GlobalUltimateBusinessName

- **Type:** string
- **Properties:** Nillable
- **Description:** The primary name of the Global Ultimate, which is the highest entity within an organization’s corporate structure and may oversee branches and subsidiaries.

### GlobalUltimateDunsNumber

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The D-U-N-S number of the Global Ultimate, which is the highest-ranking entity within an organization’s corporate structure and can oversee branches and subsidiaries.

### GlobalUltimateTotalEmployees

- **Type:** double
- **Properties:** Nillable
- **Description:** The total number of employees at the Global Ultimate, which is the highest entity within an organization’s corporate structure and may oversee branches and subsidiaries.

### ImportExportAgent

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Identifies whether a business imports goods or services, exports goods or services, and/or is an agent for goods.

### IncludedInSnP500

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A true or false value. If `true`, the company is listed in the S&P 500 Index. If `false`, the company isn’t listed in the S&P 500 Index.

### Industry

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A description of the type of industry such as Telecommunications, Agriculture, or Electronics.

### IsOwned

- **Type:** boolean
- **Properties:** Defaulted on create
- **Description:** A true or false value. True, your organization owns the record. False, your organization doesn’t own the record.

### IsParent

- **Type:** boolean
- **Properties:** Defaulted on create,
- **Description:** A true or false value. True, the company is a parent company. False, the company isn’t a parent company. A parent company owns other companies.

### Latitude

- **Type:** string
- **Properties:** Nillable
- **Description:** Used with longitude to specify a precise location, which is used to assess the Geocode Accuracy.

### LegalStatus

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Identifies the legal structure of an organization.
- **Possible values:**
  - **Cooperative**
  - **Nonprofit organization**
  - **Local government body**
  - **Partnership of unknown type**
  - **Foreign company**

### LocationStatus

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** Identifies the organizational status of a company. A numeric value represents each value.

| Organizational status | Numeric value |
| --- | --- |
| `Single location`: The business has no branches or subsidiaries. | `0` |
| `Headquarters/Parent`: A parent company that owns more than 50 percent of another company. When the company also has branches, it’s the headquarters. | `1` |
| `Branch`: A secondary location of a business. | `2` |

**note:** Only the numeric value is accepted in an API request.

### Longitude

- **Type:** string
- **Properties:** Nillable
- **Description:** Used with latitude to specify a precise location, which is used to assess the Geocode Accuracy.

### MailingCity

- **Type:** string
- **Properties:** Nillable
- **Description:** The city where a company has its mail delivered.

### MailingCountry

- **Type:** string
- **Properties:** Nillable
- **Description:** The country where a company has its mail delivered.

### MailingState

- **Type:** string
- **Properties:** Nillable
- **Description:** The state where a company has its mail delivered.

### MailingStreet

- **Type:** string
- **Properties:** Nillable
- **Description:** The street address where a company has its mail delivered.

### MailingZip

- **Type:** string
- **Properties:** Nillable
- **Description:** The postal zip code for the company.

### MarketingPreScreen

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The probability that a company pays with a significant delay compared to the agreed terms. The risk level is based on the standard Commercial Credit Score, and ranges from low risk to high risk.



**important:** Use this information for marketing pre-screening purposes only.
- **Possible values:**
  - **High risk of delinquency**
  - **Low risk of delinquency**
  - **Moderate risk of delinquency**

### MarketingSegmentationCluster

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Twenty-two distinct, mutually exclusive profiles, created as a result of cluster analysis of Dun & Bradstreet data for US organizations.
- **Possible values:**
  - **High-Tension Branches of Insurance/Utility Industries**
  - **Rapid-Growth Large Businesses**
  - **Labor-Intensive Giants**
  - **Spartans**
  - **Main Street USA**

### MinorityOwned

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether an organization is owned or controlled by a member of a minority group.

### Name

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The primary or registered name of a company.

### NationalId

- **Type:** string
- **Properties:** Nillable
- **Description:** The identification number used in some countries for business registration and tax collection.

### NationalIdType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** A code value that identifies the type of national identification number that’s used.

### OutOfBusiness

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether the company at the specified address has discontinued operations.

### OwnOrRent

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether a company owns or rents the building it occupies.

### ParentOrHqBusinessName

- **Type:** string
- **Properties:** Nillable
- **Description:** The primary name of the parent or headquarters company.

### ParentOrHqDunsNumber

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The D-U-N-S number for the parent or headquarters.

### Phone

- **Type:** phone
- **Properties:** Nillable
- **Description:** A company’s primary telephone number.

### PremisesMeasure

- **Type:** int
- **Properties:** Group, Nillable
- **Description:** A numeric value for the measurement of the premises.

### PremisesMeasureReliability

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A descriptive accuracy of the measurement such as actual, estimated, or modeled.

### PremisesMeasureUnit

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A descriptive measurement unit such as acres, square meters, or square feet.

### PrimaryNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** The six-digit North American Industry Classification System (NAICS) code is the standard used by business and government to classify business establishments according to their economic activity for the purpose of collecting, analyzing, and publishing statistical data related to the US business economy.

### PrimaryNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on its NAICS code.

### PrimarySic

- **Type:** string
- **Properties:** Nillable
- **Description:** The four-digit SIC code that’s used to categorize business establishments by industry.

### PrimarySic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The eight-digit Standard Industrial Classification (SIC) code is used to categorize business establishments by industry. The full list of values can be found at the [Optimizer Resources](http://www.dnboptimizer.com/knowledge-center/optimizer-resources.html) page maintained by Dun & Bradstreet. Maximum size is 8 characters.

### PrimarySic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### PrimarySicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on its SIC code.

### PriorYearEmployees

- **Type:** int
- **Properties:** Group, Nillable
- **Description:** The total number of employees for the prior year.

### PriorYearRevenue

- **Type:** double
- **Properties:** Nillable
- **Description:** The annual revenue for the prior year.

### PublicIndicator

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether ownership of the company is public or private.

### Revenue

- **Type:** double
- **Properties:** Nillable
- **Description:** The annual revenue of a company in US dollars.

### SalesTurnoverGrowthRate

- **Type:** double
- **Properties:** Nillable
- **Description:** The increase in annual revenue from the previous value for an equivalent period expressed as a decimal percentage.

### SalesVolume

- **Type:** double
- **Properties:** Nillable
- **Description:** The total annual sales revenue in the headquarters’ local currency. Dun & Bradstreet tracks revenue data for publicly traded companies, Global Ultimates, Domestic Ultimates, and some headquarters.

### SalesVolumeReliability

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The reliability of the `SalesVolume` figure.

### SecondNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** A NAICS code used to further classify an organization by industry.

### SecondNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding NAICS code.

### SecondSic

- **Type:** string
- **Properties:** Nillable
- **Description:** A SIC code used to further classify an organization by industry.

### SecondSic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** An additional SIC code used to further classify an organization by industry. Maximum size is 8 characters.

### SecondSic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### SecondSicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### SixthNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** A NAICS code used to further classify an organization by industry.

### SixthNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### SixthSic

- **Type:** string
- **Properties:** Nillable
- **Description:** A SIC code used to further classify an organization by industry.

### SixthSic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** An additional SIC code used to further classify an organization by industry. Maximum size is 8 characters.

### SixthSic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### SixthSicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### SmallBusiness

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether the company is designated a small business as defined by the Small Business Administration of the US government.

### State

- **Type:** string
- **Properties:** Nillable
- **Description:** The state where a company is physically located.

### StockExchange

- **Type:** string
- **Properties:** Nillable
- **Description:** The corresponding exchange for a company’s stock symbol, for example, NASDAQ or NYSE.

### StockSymbol

- **Type:** string
- **Properties:** Nillable
- **Description:** The abbreviation that’s used to identify publicly traded shares of a particular stock.

### Street

- **Type:** string
- **Properties:** Nillable
- **Description:** The street address where a company is physically located.

### Subsidiary

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether a company is more than 50 percent owned by another organization.

### ThirdNaics

- **Type:** string
- **Properties:** Nillable
- **Description:** A NAICS code used to further classify an organization by industry.

### ThirdNaicsDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding NAICS code.

### ThirdSic

- **Type:** string
- **Properties:** Nillable
- **Description:** A SIC code used to further classify an organization by industry.

### ThirdSic8

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** An additional SIC code used to further classify an organization by industry. Maximum size is 8 characters.

### ThirdSic8Desc

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code. Maximum size is 80 characters.

### ThirdSicDesc

- **Type:** string
- **Properties:** Nillable
- **Description:** A brief description of an organization’s line of business, based on the corresponding SIC code.

### TradeStyle1

- **Type:** string
- **Properties:** Nillable
- **Description:** A name, different from its legal name, that an organization may use for conducting business. Similar to “Doing business as” or “DBA”.

### TradeStyle2

- **Type:** string
- **Properties:** Nillable
- **Description:** A tradestyle used by the organization.

### TradeStyle3

- **Type:** string
- **Properties:** Nillable
- **Description:** A tradestyle used by the organization.

### TradeStyle4

- **Type:** string
- **Properties:** Nillable
- **Description:** A tradestyle used by the organization.

### TradeStyle5

- **Type:** string
- **Properties:** Nillable
- **Description:** A tradestyle used by the organization.

### UsTaxId

- **Type:** string
- **Properties:** Nillable
- **Description:** The identification number for the company used by the Internal Revenue Service (IRS) in the administration of tax laws. Also referred to as Federal Taxpayer Identification Number.

### Website

- **Type:** url
- **Properties:** Filter, Group, Nillable
- **Description:** An organization’s primary website address.

### WomenOwned

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** Indicates whether a company is more than 50 percent owned or controlled by a woman.

### YearStarted

- **Type:** string
- **Properties:** Nillable
- **Description:** The year when the company was established or the year when current ownership or management assumed control of the company.

### Zip

- **Type:** string
- **Properties:** Nillable
- **Description:** A five or nine-digit code that’s used to help sort mail.

## Usage

Use this object to return D&B Company information. These fields are read-only.

**important:** DatacloudDandBCompany can’t be used in Apex test methods, because an external web service call is required to access it. These calls are not allowed in Apex test methods.

## Additional Information

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields will be removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

