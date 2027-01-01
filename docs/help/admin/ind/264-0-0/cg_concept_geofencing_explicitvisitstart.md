---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7417ed39cfeb3c4cc1423b39494778786c908d6f0c819516eb6af031161bdb30
title: Enhanced Geofencing, Time Tracking, and Start Visit for Consumer Goods Cloud Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_geofencing_explicitvisitstart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_geofencing_explicitvisitstart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d32d799b163ef8bc8c7091425c0814b7f981afaae0fd94debb9d889a670bff1
description: With explicit start visits, make users begin a visit ‌before its execution, preventing changes to visit until the visit starts. Track the user’s time and location at key milestones during a visit, such as the start, end, and cancellation. Use geofencing to define the radius within which they can start or finish a visit, and to record if visits start or finish outside the geofenced area. Limit the number of in progress visits to one and prevent users from starting another visit until the current one is completed or canceled. With enhanced geofencing and time tracking, oversee ‌visits, control field operations, and make visit execution accurate and reliable.
products:
  - Consumer Goods
release: "264"
---
# Enhanced Geofencing, Time Tracking, and Start Visit for Consumer Goods Cloud Visits

With explicit start visits, make users begin a visit ‌before its execution, preventing changes to visit until the visit starts. Track the user’s time and location at key milestones during a visit, such as the start, end, and cancellation. Use geofencing to define the radius within which they can start or finish a visit, and to record if visits start or finish outside the geofenced area. Limit the number of in progress visits to one and prevent users from starting another visit until the current one is completed or canceled. With enhanced geofencing and time tracking, oversee ‌visits, control field operations, and make visit execution accurate and reliable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations for Geofencing and Time Tracking for Visits

- In Retail Execution visits, for geofencing validation to work, you must turn on both geofencing validation and visit start related settings in Visit Template.
- Enhanced geofencing and time tracking apply only to the visits on the Consumer Goods offline mobile app and don’t apply to visits that are carried out through the Consumer Goods Cloud desktop app.
- Enhanced geofencing and time tracking don't work on visits that use automatic call planning to set the status of the visit. The only exception is when the automatic planning is used to set the visit status as 'Planned'.
- Enhanced geofencing and time tracking apply only to customer-related visits.
- If you have upgraded the Consumer Goods Cloud managed package to Spring ’25, make the necessary changes to the page layouts to include the geolocation, time tracking, and visit start settings in the Visit Template, Visit, and Sales Org objects.

- **[Visit Time, Location, and Geofencing Settings (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_geofencing_settings.htm&release=264.0.0&type=5)**  
    Configure the Visit Template and Sales Organization objects to enable geofencing and time tracking of visits. Use the Visit object fields to capture the user’s time and location, and to identify visits that start or complete outside the geofencing range.
- **[Explicit Start Visit Configurations (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_explicitstartvisit_settings.htm&release=264.0.0&type=5)**  
    To make sure users start a visit and that at any point in time, there’s only one visit in progress for the users on the Consumer Goods Cloud offline mobile app, use these configuration settings in the Visit Start related section in Visit Template.