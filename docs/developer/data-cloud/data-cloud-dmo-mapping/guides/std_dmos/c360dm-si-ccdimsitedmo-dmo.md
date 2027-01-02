---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa423023ffb96f234c9577f773328b6808819014bf42f404e37bf231fa216d90
title: Cc Dim Site DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimsitedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e85c8f4bf04cc3ce4b365f03e409e16b2bc6d54d8f2e3c9fea4a742a124d4dc0
products:
  - Data 360
---
# Cc Dim Site DMO

This DMO stores information about different e-commerce sites or storefronts.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimSite_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [NaturalRealmId](#naturalrealmid)
- [NaturalSiteId](#naturalsiteid)
- [RealmCurrency](#realmcurrency)
- [RealmId](#realmid)
- [RealmTimeZone](#realmtimezone)
- [SiteCurrency](#sitecurrency)
- [SiteDisplayName](#sitedisplayname)
- [SiteStatus](#sitestatus)
- [SiteTaxation](#sitetaxation)
- [SiteTimezone](#sitetimezone)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a site.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the site record was last updated.

### NaturalRealmId

- **Field API Name:** `NaturalRealmId__c`
- **Data Type:** TEXT
- **Description:** The natural key of the realm as represented in the source system.

### NaturalSiteId

- **Field API Name:** `NaturalSiteId__c`
- **Data Type:** TEXT
- **Description:** The natural key of the site as represented in the source system.

### RealmCurrency

- **Field API Name:** `RealmCurrency__c`
- **Data Type:** TEXT
- **Description:** Alpha-3 currency code used by the realm.

### RealmId

- **Field API Name:** `RealmId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for the realm the site belongs to.

### RealmTimeZone

- **Field API Name:** `RealmTimeZone__c`
- **Data Type:** TEXT
- **Description:** Timezone of the realm.

### SiteCurrency

- **Field API Name:** `SiteCurrency__c`
- **Data Type:** TEXT
- **Description:** Alpha-3 currency code used by the site.

### SiteDisplayName

- **Field API Name:** `SiteDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the site.

### SiteStatus

- **Field API Name:** `SiteStatus__c`
- **Data Type:** TEXT
- **Description:** Current operational status of the site.

### SiteTaxation

- **Field API Name:** `SiteTaxation__c`
- **Data Type:** TEXT
- **Description:** Taxation rules or status for the site (for example, gross/net).

### SiteTimezone

- **Field API Name:** `SiteTimezone__c`
- **Data Type:** TEXT
- **Description:** Normalized timezone for the site.
