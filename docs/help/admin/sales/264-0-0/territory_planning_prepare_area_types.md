---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fde651eddd5e2f3cb222a104eb7dd0fb2732d24f53c7bfd7a281f10006ca93e
title: Create Area Types for Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare_area_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_area_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba990663ab287e5911bc3efc6bea77146742866e4200785b2627389a767dc08f
description: Map each area in Territory Planning to a territory type in Sales Territories. When you publish an alignment, Territory Planning uses the area’s type. Blank or invalid area types use the default territory type that you select when you publish.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Area Types for Territory Planning

Map each area in Territory Planning to a territory type in Sales Territories. When you publish an alignment, Territory Planning uses the area’s type. Blank or invalid area types use the default territory type that you select when you publish.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86881e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86881e77 ">To manage Territory Planning options in the Salesforce Maps package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86881e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Next to the Salesforce Maps package, click **Configure**.
3. Under Territory Planning, click **Area Types**.
4. Create an area type.
    
    - If Sales Territories is enabled, map the area type to a territory type.
    - If Sales Territories isn’t enabled, enter the area type name.
5. Save your work.

The area editor shows a **Territory Type** list after you create at least one area type. The list shows the area types that you created. It doesn’t show Sales Territories types directly. If an area has a type that you later remove, the area editor indicates that the type is invalid so you can select a valid area type.

When you publish an alignment to Sales Territories, Territory Planning uses each area’s type. Select a **Default Territory Type** for areas whose type is blank or invalid.

When you import a territory model from Sales Territories, or when you edit a territory model, Territory Planning fills each area type from the territory type and this mapping. If an imported territory type has no matching area type, the area type stays blank.