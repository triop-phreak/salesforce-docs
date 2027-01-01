---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f37c08f21729efdf1575ed706005e92e32d9f2bac7e848ad34a7f14c522a6fd3
title: Use Power Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_use_power_update_151257.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_use_power_update_151257.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51d58948c8c87db292ea9678a4fd84ddb6d413d6a4c30668a6f867793309d092
description: In the review cart, click the Power Update button to open the Power Update Visualforce page, which has three panels.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Use Power Update

In the review cart, click the **Power Update** button to open the Power Update Visualforce page, which has three panels.

1. Go to the review cart for an opportunity, order, or quote.
2. Click **Power Update**.
3. In the Query panel, from the **Add a Field to Query** picklist, select a field to search for.
    
    The field name you selected appears in a line below the picklist.
4. Select an operator.
5. Enter a value for which to search.
6. To enter more search criteria, repeat steps 2 through 4.
7. Click **Query**.
8. In the Records panel, select the line items to change.
9. In the Edit panel, on the Replace tab, from the **Add a Field to Change** picklist, select the field to change.
    
    The field name you selected appears in a line below the picklist.
10. Select an operator.
11. Enter the value to replace the values in the selected line items.
12. Click **Replace**.
13. Click one of the following buttons:
    
    - Click the **Exit** button to close the Power Update page. If any values were changed, they remain changed, but Power Update does not recalculate prices.
    - Click the **Exit & Validate** button to close the power Update page and update the prices based on the changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    When an Apex job performs updates, Power Update automatically recalculates pricing.