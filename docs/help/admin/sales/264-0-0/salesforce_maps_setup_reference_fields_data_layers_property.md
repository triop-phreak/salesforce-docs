---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b323106db2a69b462246129b6fb428900d2af47fe20b49feb62c9d24cff120e
title: Fields for Property Data (USA)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_reference_fields_data_layers_property.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_reference_fields_data_layers_property.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51d1b753fd78bfb8ee22f5cab5e8cc736cf6e391aa24413bfaf31c69dde0810f
description: Generate more leads when you identify opportunities using public US property data available in Salesforce Maps. Filter and plot data layers that help you discover customers who can benefit from your products and services.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Fields for Property Data (USA)

Generate more leads when you identify opportunities using public US property data available in Salesforce Maps. Filter and plot data layers that help you discover customers who can benefit from your products and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Salesforce Maps works with data providers that supply property data. Periodically, these providers update their data, which means that your data layers reflect those updates. If the providers change their data formats, Salesforce Maps includes new data layers for you to plot on the map. Salesforce Maps can update, replace, or remove property data at any time.

An automated valuation model (AVM) estimates current market value. ATTOM Data Solutions models open loans into first, second, and third lien position. Heating, ventilation, and air conditioning (HVAC) fields describe cooling, heating fuel, and heating type.

Property Data Fields (USA)  
| Field | Description |
| --- | --- |
| Area Building Definition Code | Describes the area in the AreaBuilding value. |
| Area of Total Living Space (Square Feet) | Total living area, in square feet, of all structures on the property. |
| Assessor Last Sale Amount | Amount paid by the primary owner as provided by the assessor. |
| Assessor Last Sale Date | Date when the primary owner acquired the property as provided by the assessor in the format YYYY-MM-DD. |
| Assessor Prior Sale Amount | Amount paid by the previous owner as provided by the assessor. |
| Available Equity | The AVM market value minus the outstanding loan total. |
| Census Block Group | US Census assigned Block Group for subject property. |
| Census Tract | US Census assigned Tract Code for subject property. |
| Combined Statistical Area | Combined Statistical Area (CSA) names. Area consisting of at least two adjacent metropolitan and micropolitan statistical areas that have substantial employment interchange as defined by the Office of Management and Budget (OMB). |
| Construction Type | The construction type of the primary structure. |
| Contact: Owner Mailing Address Carrier Route | The owner's mailing carrier route. |
| Contact: Owner Mailing Address City | The owner's mailing city. |
| Contact: Owner Mailing Address Full | The owner's full mailing address. |
| Contact: Owner Mailing Address State | The owner's mailing state. |
| Contact: Owner Mailing Address Type | Mailing Standard U.S., PO Box, Rural Route. |
| Contact: Owner Mailing Address Zip | The owner's mailing ZIP code. |
| Contact: Owner Mailing Address Zip 4 | The owner's mailing ZIP+4 code. |
| Contact: Owner Mailing County | The mailing county for the owner address. |
| Contact: Owner Mailing FIPS | The mailing Federal Information Processing Standard (FIPS) code for the county. |
| Core-Based Statistical Area (CBSA) Name | A US geographic area defined by the Office of Management and Budget (OMB). |
| Count: Bathrooms | The total number of rooms used as bathrooms. Includes partial bathrooms. You can interpret this value. |
| Count: Bedrooms | The number of rooms that qualify as bedrooms. |
| Count: Buildings | The number of buildings on the property. |
| Count: Fireplace | Indicates the number of fireplaces on a property. |
| Count: Rooms | The number of rooms for all the buildings on the property. If multiple buildings exist, the values are aggregated. |
| Count: Stories | The number of stories for the buildings on the property. If multiple buildings exist, the values are aggregated. |
| Count: Units | The number of units encompassed by the property. |
| Current First Position Mortgage Type | The type of loan: conventional, construction, HELoC, or FHA. The model determines which loan is in the first lien position. |
| Current First Position Open Loan Amount | Original amount of the first-lien loan. |
| Current First Position Open Loan Document Number Formatted | Recorded document number of the first-lien loan. |
| Current First Position Open Loan Interest Rate | Interest rate of the first-lien loan. |
| Current First Position Open Loan Interest Rate Type | When available, the interest-rate terms of the first-lien loan. Left blank if unknown. |
| Current First Position Open Loan Lender Info Entity Classification | Lender type of the first-lien loan. |
| Current First Position Open Loan Lender Name First | If the lender is a company, the complete lender name for the loan in the CurrentFirstPositionOpenLoanDocumentNumberFormatted field. If the lender is an individual, the lender's first name for that loan. |
| Current First Position Open Loan Lender Name Last | If the lender is an individual, the lender's last name for the loan in the CurrentFirstPositionOpenLoanDocumentNumberFormatted field. |
| Current First Position Open Loan Recording Date | Recording date of the document for the first-lien loan. |
| Current First Position Open Loan Type | Type of first-lien loan: P (Purchase), R (Refinance), or E (Equity). |
| Current Open Loan Amount | Current First Position Open Loan Amount + Current Second Position Open Loan Amount + Current Third Position Open Loan Amount. |
| Current Second Position Mortgage Type | The type of loan: conventional, construction, HELoC, or FHA. The model determines which loan is in the second lien position. |
| Current Second Position Open Loan Amount | Original amount of the second-lien loan. |
| Current Second Position Open Loan Document Number Formatted | Recorded document number of the second-lien loan. |
| Current Second Position Open Loan Interest Rate | Interest rate of the second-lien loan. |
| Current Second Position Open Loan Interest Rate Type | When available, the interest-rate terms of the second-lien loan. Left blank if unknown. |
| Current Second Position Open Loan Lender Info Entity Classification | Lender type of the second-lien loan. |
| Current Second Position Open Loan Lender Name First | If the lender is a company, the complete lender name for the loan in the CurrentSecondPositionOpenLoanDocumentNumberFormatted field. If the lender is an individual, the lender's first name for that loan. |
| Current Second Position Open Loan Lender Name Last | If the lender is an individual, the lender's last name for the loan in the CurrentSecondPositionOpenLoanDocumentNumberFormatted field. |
| Current Second Position Open Loan Recording Date | Recording date of the document for the second-lien loan. |
| Current Second Position Open Loan Type | Type of second-lien loan: P (Purchase), R (Refinance), or E (Equity). |
| Current Third Position Mortgage Type | The type of loan: conventional, construction, HELoC, or FHA. The model determines which loan is in the third lien position. |
| Current Third Position Open Loan Amount | Original amount of the third-lien loan. |
| Current Third Position Open Loan Document Number Formatted | Recorded document number of the third-lien loan. |
| Current Third Position Open Loan Interest Rate | Interest rate of the third-lien loan. |
| Current Third Position Open Loan Interest Rate Type | When available, the interest-rate terms of the third-lien loan. Left blank if unknown. |
| Current Third Position Open Loan Lender Info Entity Classification | Lender type of the third-lien loan. |
| Current Third Position Open Loan Lender Name First | If the lender is a company, the complete lender name for the loan in the CurrentThirdPositionOpenLoanDocumentNumberFormatted field. If the lender is an individual, the lender's first name for that loan. |
| Current Third Position Open Loan Lender Name Last | If the lender is an individual, the lender's last name for the loan in the CurrentThirdPositionOpenLoanDocumentNumberFormatted field. |
| Current Third Position Open Loan Recording Date | Recording date of the document for the third-lien loan. |
| Current Third Position Open Loan Type | Type of third-lien loan: P (Purchase), R (Refinance), or E (Equity). |
| Deed Last Sale Date | The latest sale date in the format YYYY-MM-DD. |
| Deed Last Sale Price | The latest sale price. |
| Fireplace Type | Indicates the presence or absence of a fireplace. It also indicates the type of fireplace the property contains. |
| First Owner Type | Shows whether the first owner is a company, an individual, a government, or unknown. |
| Flag: Loan | True if loan data exists. |
| Flag: Owner Occupied | Owner status (Absentee or Occupied). Logic-based. |
| Flag: Parking Carport on Property | Shows whether the property includes a carport and any information about the carport. |
| Foundation Type | Indicates the type of foundation for the primary structure on the property. |
| Gross Area of All Structures (Square Footage) | Total gross area, in square feet, of all structures on the property. |
| HVAC Cooling Type | The HVAC cooling method or system. |
| HVAC Heating Fuel Type | The primary HVAC heating fuel. |
| HVAC Heating Type | The HVAC heating method or system. |
| Last Ownership Transfer Date | Last sale date for the most recent ownership transfer. This date can match AssessorLastSaleDate. It can also show a non-arm's-length transfer after the most recent sale. Format: YYYY-MM-DD. |
| Lendable Equity | 80% of available equity: AVM market value minus the outstanding loan total. |
| Loan-to-Value Ratio (LTV) | Loan-to-value ratio. Divide the open loan total by the AVM value. |
| Lot Area (Square Footage) | Indicates the lot size in square feet. |
| Lot Depth (Feet) | Indicates the lot depth in feet. |
| Lot Size (Acres) | Indicates the lot size in acres. |
| Lot Width (Feet) | Indicates the lot width in feet. |
| Metropolitan Statistical Area Name | Metropolitan Statistical Area Name as defined by the Office of Management and Budget (OMB). |
| Owner 1 Name Full | Full, unparsed name of first owner. |
| Owner 2 Name Full | Full, unparsed name of second owner. |
| Ownership Vesting Type | Shows the form of ownership vesting. |
| Parcel Number Formatted | Legacy Parcel. Deprecated. No longer supported. |
| Parcel Number Raw | Primary Parcel Number and unique identifier within the county or jurisdiction. |
| Parking Garage Area (Square Footage) | Garage square footage. |
| Parking Garage Type | Indicates whether the property includes a garage and any information about the garage, such as attached or detached. |
| Pool Type | Indicates whether the property includes a pool and any information about the pool. |
| Porch Area (Square Footage) | The total square footage of porches on the property. |
| Porch Type | Shows whether the property includes a porch and, when available, the porch type. |
| Previous Assessed Value | Previous Total assessed value. |
| Primary Exterior Wall Covering Material | Indicates the primary exterior wall covering material. |
| Property Address County | The property's county. |
| Property Address State Code | The property's state. |
| Property: Address City | The city of the property address. |
| Property: Address Full | The full property address. |
| Property: Address State | The state of the property address. |
| Property: Address Zip | The ZIP code of the property address. |
| Property: Address Zip 4 | The ZIP+4 code of the property address. |
| Property: Jurisdiction Name | Name of the tax jurisdiction. Typically the county, with some exceptions. Exceptions are primarily in New England where the townships are the taxing authorities. |
| Property: Latitude | The property's latitude, in degrees. |
| Property: Longitude | The property's longitude, in degrees. |
| Property: Use (Detail) | Standardized value to describe property use. Derived from jurisdiction-specific zoned use value obtained from the Assessor. |
| Property: Use Group (Main) | General property type description, such as residential, commercial, or other. |
| Record Year Added | The year ATTOM Data added the current parcel number to its databases. |
| Roof Material | The roof's primary finish material. |
| Second Owner Type | Shows whether the second owner is a company, an individual, a government, or unknown. |
| Structure Style Type | Indicates the structural style or the presence of specific style elements in the structure. |
| Subdivision Name | Subdivision name. |
| Tax: Assessed Value Improvements | Assessed value of the improvements. |
| Tax: Assessed Value Land | Assessed value of the land. |
| Tax: Assessed Value Total | Total assessed value. |
| Tax: Billed Amount | Tax amount billed for the tax year. |
| Tax: Fcal Year | The fiscal year of the property taxes in this record. Values aren't always present. |
| Tax: Market Value Improvements | Market value of the improvements. |
| Tax: Market Value Land | Market value of the land. |
| Tax: Market Value Total | Total market value. |
| Tax: Year Assessed | Year of assessed values. |
| Type of View From Property | Shows whether the property has an ocean, mountain, or other favorable or unfavorable view. |
| Year Built (Adjusted for Structural Changes) | Adjusted year built based on the condition and major structural changes of the structure. |
| Year Built (Primary Structure) | Year built of the primary structure. |