---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c59bff89ce56a79f146d96a785e09a81987271bf4fe759c127c315d314e4ea
title: Configure Visit Record Type Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure_visit_record_type_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_visit_record_type_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6546f1ffc36d1b76783a038a3995ce9d3d04a9478cc214797e701438c17d3a31
description: Turn on Visit Record Type Routing and map a Visit record type to the experience your reps use for that activity, such as a store check or an order.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Record Type Routing

Turn on Visit Record Type Routing and map a Visit record type to the experience your reps use for that activity, such as a store check or an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142900e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142900e66 ">To configure Visit Record Type Routing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142900e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Before you map a Visit record type to an experience, create the Visit record type and build or confirm the target experience.

1. Turn on Visit Record Type Routing.
    1. From Setup, in the Quick Find box, find and select **Life Sciences Customer Engagement Setup**.
    2. From Enable Life Sciences Cloud for Customer Engagement Features, turn on **Record Type-Based Routing**.
        
        This is an org-wide master switch. Individual routing configurations created in the next procedure have no effect until this setting is on.
2. Create a Visit record type-to-experience mapping.
    1. From the App Launcher, find and select **Admin Console**.
    2. Select **Record Type-Based Routing Configuration**.
    3. Click **New**.
    4. Enter a master label and developer name.
    5. Select an object.
    6. Select a record type.
    7. Select an action. You can choose **New** or **Edit**.
        
        - New routes the record-creation flow.
        - Edit routes the record-editing flow.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Create both New and Edit mappings for every Provider Visit record type that should continue to use the existing HCP visit experience. Without these mappings, enabling Record Type Routing prevents those record types from launching the existing LogAVisit experience.
    8. Select the **Life Sciences Standard** component.
        
        This determines which component field users see for the selected object, record type, and action.
    9. Save your changes.