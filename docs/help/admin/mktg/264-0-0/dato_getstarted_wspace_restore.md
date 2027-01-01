---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f135c64eb7d7373e05dc4d231de109711604ff91462aca5e60f9013716f2dc6d
title: Restore Deleted Workspace Items in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_wspace_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_wspace_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cd7dc9b48f834bc9165b94c3599932354bfd712c0fde6599ac54451cd03e29a
description: When you delete collections, pages, data streams, goals, templates, reports, pivot tables, calculated dimensions, dimension hierarchies, calculated measurements, filtered measurements, transformation rules, or highlighting rules, they are placed in the workspace bin. You can restore these items if needed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Restore Deleted Workspace Items in Marketing Cloud Intelligence

When you delete collections, pages, data streams, goals, templates, reports, pivot tables, calculated dimensions, dimension hierarchies, calculated measurements, filtered measurements, transformation rules, or highlighting rules, they are placed in the workspace bin. You can restore these items if needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d96240e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d96240e38 ">To restore deleted workspace items</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96240e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

When you restore a collection, all items below it, such as dashboard pages and widgets, are also restored. When you restore a dashboard page, the collections and all their content are also restored if deleted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Only data streams can be permanently deleted from the workspace bin . All other entities can’t be removed.

1. On the left side of the navigation bar, click the workspace name.
2. Click the workspace settings gear icon.
3. In the left panel, expand **Workspace Tools** and then click **Bin**.
4. Select the items you want to restore, set the date range, and then click **Restore**.