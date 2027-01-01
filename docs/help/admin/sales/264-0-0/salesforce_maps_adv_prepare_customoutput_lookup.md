---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acaf2d2ace983361e1641ebd375412f323d7d37a1c82669b118093e037dcf062
title: Create a Lookup Relationship Between Your Custom Object and Waypoints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare_customoutput_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d392e5eed04b54b3035ccd305559348644e3ef95f4b18065deb82fde1d50ce3
description: After you create your custom object for Salesforce Maps Advanced output, create a lookup relationship with the Maps Advanced Route Waypoint object.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create a Lookup Relationship Between Your Custom Object and Waypoints

After you create your custom object for Salesforce Maps Advanced output, create a lookup relationship with the Maps Advanced Route Waypoint object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3808e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3808e60 ">To customize settings and create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3808e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object, and then select **Object Manager**.
2. Create and name your custom object in Object Manager.
3. Select **Fields & Relationships**, and then click **New**.
    
    ![Object Manager with Incident custom object displayed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/mapsadvanced_objmgr.png)
4. On the New Custom Field page, under Data Type, select **Lookup Relationship**, and then click **Next**.
5. From the Related To list, select **Maps Advanced Route Waypoint**, and then click **Next**.
6. On the New Relationship page, specify the field label and field name, and then click **Next**.
    1. Field Label: Maps Advanced Route Waypoint
    2. Field Name: WA\_AdvRouteWaypoint
7. Configure optional field-level security and other settings for the custom object, and then save your work.

Next, create a custom event to ensure that your custom object’s records appear on your reps’ schedules.