---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43216219001e02eff4875d78f7a4c0a9f06b3274982ea3968c343ec4ed668b26
title: View Parent and Child Records in One Node on an ARC Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_view_child_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_view_child_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37b99dd1d85ffc4e7feb1f36065097bc3add6ed1508377355be38ef53f47148b
description: When Show Child Records is enabled for a node, view the parent object record and its child records in a single, unified view.
products:
  - Manufacturing
release: "264"
---
# View Parent and Child Records in One Node on an ARC Relationship Graph

When Show Child Records is enabled for a node, view the parent object record and its child records in a single, unified view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1948e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1948e65 ">To view parent and child records on ARC graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1948e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

1. Navigate to a record page and click the ARC Graph tab.
2. When **Show Child Records** is enabled, child records show in the same node as the parent node.
3. If there are more than five child records, click **Show More** to see more records.
4. To show record details, click a record name on a node.
    
    ![ARC graph show child records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/fsc_arc_show_child_records_graph.PNG)

#### See Also

- [Configure Show Child Records on an ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_configure_show_child_records.htm&release=264.0.0&type=5 "Show all child records with a parent record on an ARC Relationship Graph to let your users see relationship data in a single, unified view. When users view the ARC Relationship Graph on a record page, child records automatically show in the same node as the parent node, and users don’t have to click a record to see the child records.")