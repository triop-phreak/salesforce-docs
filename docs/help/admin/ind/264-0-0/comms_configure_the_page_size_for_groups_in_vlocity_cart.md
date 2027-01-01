---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 309ffdb4e3640ae5b748806c39f0bf7b0da2b595fa8a456a0d5a596d75184999
title: Configure the Page Size for Groups in Industries Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_page_size_for_groups_in_vlocity_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_page_size_for_groups_in_vlocity_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d0775e01ca5bda18560a0c320d058ffac0957a13c60c32060fb19edc382cf57
description: Learn how to configure the page size for groups, group members, or ungrouped items. When you configure the page size, it impacts the number of results for each item that appears on the managed group page and the Vlocity Group Cart page.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Page Size for Groups in Industries Cart

Learn how to configure the page size for groups, group members, or ungrouped items. When you configure the page size, it impacts the number of results for each item that appears on the managed group page and the Vlocity Group Cart page.

You can configure the page size for the following items:

- groupPageSize: Page size for groups returns the number of groups you can view. The default is set to 20 for optimum performance. If you create more than 20 groups, you can click the **Load More Groups** button to view the longer list.
- groupedServicePageSize: Page size for groups returns the number of items that are grouped together. The default is set to 20 for optimum performance. If you add more than 20 within a group, the **Load More** button is available. Click it to view the longer list within that group.
- ungroupedServicePageSize: Page size returns the number of individual items that are not grouped. The default is set to 30 for optimum performance. If you have more than 30 items that are not grouped, the **Next** and **Previous** buttons are available so you can view the longer list of ungrouped items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If your org has more than 2,000 records for any grouping object, Salesforce recommends that you apply filters to retrieve your search results because the maximum query result is set to 2,000 on the Salesforce platform. Using `OFFSET` is an efficient way to handle large result sets.

- For more information about `OFFSET` considerations, see the [Salesforce documentation](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_offset.htm).

To configure the page size:

1. Go to the App Launcher.
2. Search for and open the Vlocity OmniScript Designer.
3. Search for and open the **MultiServiceCPQConfiguration** script.
4. Click **Deactivate Version**.
    
    ![Deactivate Version is a button on the Script Configuration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/multiserviceconfiguration_deactivate.png)
5. Click **SetPageSizeForServicePoints** listed in Structure.
6. Change the value for each element name you want to configure.
    
    The default values are set to:
    
    - groupPageSize = 20
    - groupedServicePageSize = 20
    - unGroupedServicePageSize = 30
    
    ![Figure is described in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/service_points_set_page_size.png)
7. Go to Script Configuration and click **Activate Version**.