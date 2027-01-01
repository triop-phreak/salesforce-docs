---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72f789d55cf1f0368f1ee06363e2ee106ad3b99241bc4c116c87abbf8ea2c3d2
title: Create Tour from Route (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_tours_from_route.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_tours_from_route.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbfa7c4d8c0015aa07cf94f2daedd72b693ef0049d4639d29b05a359c2242cfa
description: You can create van-sales tours from the routes for the warehouse drivers. When you create a tour from a route, the system populates the tour data from the route. You can define the tour date, add tour notes, and adjust the tour data.
products:
  - Consumer Goods
release: "264"
---
# Create Tour from Route (Enhanced Model)

You can create van-sales tours from the routes for the warehouse drivers. When you create a tour from a route, the system populates the tour data from the route. You can define the tour date, add tour notes, and adjust the tour data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19805e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19805e48 ">To manage tours:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19805e48 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>
          </tr>
        </tbody>
      </table>

Before you create a tour from a route, make sure that:

- Make sure that multiple customers are added to a route.
- The route is present and is in the active status.
- The route has an associated tour template and the tour template is in the active status.
- The route has at least one customer with a visit.

1. From the App Launcher, find and select **Tours**.
2. Click **New Tour via Route**.
3. Enter the tour name, description, reference route, and start date time (based on the route selection).
4. Save your changes.

The system creates a tour with the status set as Initial. The system presets all tour details from the tour template, the tour checks, and the tour object references. The system also presets the warehouse, user, and vehicle details from the associated route. The system creates a corresponding visit for each customer on the route and associates it with the tour.