---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 211b7bf8489c1ee8531f6ff09b129991d46836a58019dee47a49625c2c304d4a
title: Automotive Cloud Fields on BusinessProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-businessprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-businessprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ca98bf938f6a8e780ceede9189f384a783094be876025d38ee14290d98bc4a5
products:
  - Automotive
---

# Automotive Cloud Fields on BusinessProfile

Standard fields extend the BusinessProfile object for use in Automotive Cloud to represent information about partner account details.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: BusinessProfile](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_businessprofile.htm)

## Fields

### `BusinessPartnerCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique code that identifies the business partner. This field is available in API version 56.0 and later.

### `BusinessPartnerRegisteredName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the business partner that’s registered as the legal name with the authorities. This field is available in API version 56.0 and later.

### `BusinessPartnerType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of business partner and the role of the partner in relation to a vehicle. This field is available in API version 56.0 and later. Possible values are:

-   `Original Equipment Manufacturer`
-   `Sales Dealer`
-   `Service Dealer`
-   `Customer`
-   `Distributor`
-   `Financier`
-   `Importer`
-   `Third-Party Body Shop`

### `ExternalReferenceNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The ID of the business partner that’s maintained on its source system. This field is unique within your organization. This field is available in API version 56.0 and later.

### `RegionName`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the name of the region where the business partner operates from. This field is available in API version 56.0 and later. Possible values are: `California`, `Texas`, or `Washington`.

### `ServiceType`

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the type of service provided by the business partner. This field is available in API version 56.0 and later. Possible values are: `Spare Parts Sales`, `Sales`, `Repair & Maintenance`, or `Consultation`.

