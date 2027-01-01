---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c694f9c37a832ed4fd63c239e1f814ed32ee3cbffd7c953656f3cb448f6c0367
title: Select, Add, and Validate a Location in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_selectaddand_validate_a_location_in_enterprise_salesmanagement_56042.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_selectaddand_validate_a_location_in_enterprise_salesmanagement_56042.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1287e9c0ee335772f824165d67bef8217f39cd7eb144057bd0013b7e69a26a88
description: Learn how to add single and multiple locations in Enterprise Sales Management. You can also use the Google Maps API to select and validate an address.
products:
  - Communications
release: "264"
---
# Select, Add, and Validate a Location in Enterprise Sales Management (Managed Package)

Learn how to add single and multiple locations in Enterprise Sales Management. You can also use the Google Maps API to select and validate an address.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. To select and add a new location:
    1. On the enterprise quote page or enterprise order page, click the Location tab.
    2. Click **Add Location**.
    3. Enter the street address.
    4. Select the appropriate location from the list of matches and click **Add Location**.
2. To validate a location, after adding a location, select the location that you want to validate. From the overflow menu at the top of the page, select **Validate**. When you select Validate, the Address Validation Date and Status columns are additionally shown. Validation has three possible outcomes, indicated by the following colors:
    1. Green indicates that the validation is successful and there is exactly one address that matches the specified address criteria.
    2. Orange indicates that the validation is partially successful and there are multiple possible addresses that match the specified address criteria.
    3. Red indicates that the validation has failed and there are no addresses that match the specified address criteria.
3. When validation is partially successful, you can select **Fix Location** and select the appropriate address from the list of possible addresses.

## Select and Add Multiple Locations

In Enterprise Sales Management, you can easily add multiple locations by selecting the addresses in the Service Account column on the Locations tab.

1. On the enterprise quote page or enterprise order page, click the Location tab.
2. Click **Add Service Account**.
3. Enter the required address. As you start to type the address, a list of possible matches is shown.
4. Select all the appropriate locations from the list of locations and click **Add Service Account**.