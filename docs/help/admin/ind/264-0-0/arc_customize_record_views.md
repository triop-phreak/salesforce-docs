---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f1b3beb21b51a114e5334a713c834546b536f8e71f4edf54a1e012dc33f87af
title: Customize Actionable Relationship Center Graph Views on a Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/arc_customize_record_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.arc_customize_record_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85aa647195069cc6319a9539cf19c7f78f4ebc0bcb34de4ff6762aa2a2d49630
description: Customize graphs on records to show only the records you need. Change which objects appear in the graph, apply filters to show records based on certain criteria, sort records, and save custom views with applied filters.
products:
  - Manufacturing
release: "264"
---
# Customize Actionable Relationship Center Graph Views on a Record

Customize graphs on records to show only the records you need. Change which objects appear in the graph, apply filters to show records based on certain criteria, sort records, and save custom views with applied filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d937e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d937e65 ">To customize ARC graphs on records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d937e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_note.png)

Note To customize ARC graph views on a record, you must enable Customize Views when you create the graph.

1. Open the relationship graph on a record.
2. To apply an object-level filter, click ![An icon with horizontal sliders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_icon_object_filter_slider.png) for the top-level node and deselect objects to remove them from the graph.
3. To apply a record-level filter or sort the records, click ![A funnel icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_icon_filter.png) for a node in the graph, such as Cases.
4. For Sort By, select a method to sort the records.
5. Click **Add Filter**.
6. Select the entity type that the filter applies to, such as **Object**, **Junction**, or **Peer**.
7. In Field, search for and select a field to filter by, such as **Priority**.
8. Select an operator, such as **equals**.
9. Enter a value, such as High.
10. To apply the filter, save your work.
11. To save the current view, click ![A gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_icon_gear.png), and then select **Save View As**.
12. Enter a name for the view and then click **Save View**.
    
    You can save up to 10 views of a graph.
13. To change views, click the graph name, and then select the desired view.
14. To save changes to the view, click ![A gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_icon_gear.png), and then select **Update View**.
15. To delete a view, click ![A gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_icon_gear.png), and then select **Delete View**.