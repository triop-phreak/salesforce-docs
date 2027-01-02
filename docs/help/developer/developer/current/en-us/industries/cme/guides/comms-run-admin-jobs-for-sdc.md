---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acb72d829a5cd8f2758447b80282120cadbb688a36f4e3a709cb26bebdded9ec
title: Run Admin Jobs for Standard Digital Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-run-admin-jobs-for-sdc.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-run-admin-jobs-for-sdc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e6654bb03e8cecc119da84cabace6cea3e19bffd6064ac0c69dfafe8aade871
products:
  - Industry Solutions
---
# Run Admin Jobs for Standard Digital Commerce

After enabling Standard Digital Commerce, run jobs in Vlocity CMT Administration to prepare your org to use Standard Digital Commerce.

1.  From the App Launcher, find and select **Vlocity CMT Administration**.

2.  Under the Admin Console section, click **Maintenance Jobs**.

3.  Run the following jobs:

    1.  [INTERFACE IMPLEMENTATION MAINTENANCE (MERGE)](https://help.salesforce.com/s/articleView?id=ind.comms_interface_implementation_maintenance__merge_.htm&type=5)

    2.  [FIELD MAPS MAINTENANCE](https://help.salesforce.com/s/articleView?id=ind.comms_field_maps_maintenance.htm&type=5)

    3.  [OBJECT MAP MAINTENANCE](https://help.salesforce.com/s/articleView?id=ind.comms_object_maps_maintenance.htm&type=5)

    4.  [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&type=5)

    5.  [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&type=5). Ensure that you select **Delete Old Data**.

    6.  [REFRESH PLATFORM CACHE (FULL)](https://help.salesforce.com/s/articleView?id=ind.comms_Refresh_Platform_Cache_Full.htm&type=5)
    7.  [LOAD API METADATA](https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm&type=5). This populates the API Metadata table as part of Digital Commerce Cache Management.

4.  Click **Back to dashboard**.

5.  Under the Admin Console section of Vlocity CMT Administration, click **Cache Catalog Product Definition**.

6.  Click **Start**.

7.  Select the catalogs that you want to be accessible using the APIs and click **Ok**.
