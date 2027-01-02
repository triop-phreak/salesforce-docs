---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7009441cb463b7d8adb564b1b6bae97f8e5f87a29b40ae1c91c805b0f0678835
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/net-zero-cloud-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/net-zero-cloud-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d4bd7b36084e61ee96dc20ef2fbc0afa18dcb9b8829900e8fbbd4dda89eddab
products:
  - Net Zero
---

# Resources

Here’s a list of Net Zero Cloud Business API resources.

-   **[Allocate Scorecard Emissions](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-supplier-management-allocate.md)**  


    Allocate final emissions to procurement items. Update the AllocationStatus field on the scorecard on a successful allocation. The API allocates final emissions to procurement items based on the calculated value of the FinalScorecardEmissions field.

-   **[Annual Emission Inventory Recalculation](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-annual-emission-recalculation.md)**  


    Recalculate a record whenever you update data, such as emission factors.

-   **[Associate Scorecard Procurement Items](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-supplier-management-associate.md)**  


    Associate procurement items from supplier management to the active scorecard. Only procurement items with an unpopulated lookup can be associated with the scorecard. The API collects the procurement items that lie in between the StartDate and the EndDate as per the scorecard.

-   **[Carbon Footprint Recalculation](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-footprint-recalculation.md)**  


    Recalculate a record whenever you update data, such as emission factors.

-   **[Carbon Inventory](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-sustainability-carbon-inventory.md)**  


    Capture your organization’s carbon footprint from a source for a certain time period by creating an annual emissions inventory. Using this data as the base, achieve your emissions reduction targets and fulfill your Net Zero commitment.

-   **[Compute Data Gap Fillers](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resource-compute-datagap-fillers.md)**  


    Identify and get energy consumption records associated with the Stationary Asset Carbon Footprint object that are missing for a given period. You can fill any energy use data gaps for a stationary asset categorized as a commercial building.

-   **[Data Gap Percentage Calculation](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/netzero-connect-resource-datagap-percent-calc.md)**  


    Calculate a record whenever you update data, such as emission factors.

-   **[Date Issues](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resource-identify-date-issues.md)**  


    Identify and get energy consumption records with date issues associated with the Stationary Asset Carbon Footprint object.

-   **[Dynamic Data Gap Percentage Calculation](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/netzero-connect-resource-datagap-dynamic-percent-calc.md)**  


    Calculate the list of data gaps for stationary assets for a dynamic date range.

-   **[Object API Name](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-objectapi-name.md)**  


    Retrieve information of an object in JSON format, which can be used further to create a CSV template for uploading data.

-   **[Recalculate Building Energy Intensity](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resource-bei-recalculation.md)**  


    Recalculate the building energy intensity (BEI) based on filters such as fuel type, building type, and geolocation.

-   **[Retrieve the List of Objects](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-objects.md)**  


    Retrieve the list of objects for a specified feature.

-   **[Sync Sustainability Credit](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-sync-sustainability-credit.md)**  


    Synchronize your organization’s carbon footprint sustainability credits from the MarketPlace to NetZero Cloud. The API popluates the SustainabilityCredit, SustainabilityPurchase, and CrbnCreditProject records in Netzero Cloud.

-   **[Lock Record](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-lock-record.md)**  


    Lock a record in Salesforce object to prevent data modification after carbon footprint is calculated.

-   **[Unlock Record](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/resources/connect-resources-unlock-record.md)**  


    Unlock a record in Salesforce object to update data.


