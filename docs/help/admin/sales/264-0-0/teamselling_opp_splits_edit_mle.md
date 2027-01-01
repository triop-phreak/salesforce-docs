---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96c2f9d6258cbb92ce9d97cb7567083bd150981167e5f49df30f7e0aa024b67
title: Edit Splits Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_opp_splits_edit_mle.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_edit_mle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac71a05c3b74af430a50af5fccc6f1dd58ba7f29f5249616e904bb287dde432
description: Choose the fields for sales reps to use when managing opportunity splits and opportunity product splits.
products:
  - Sales Cloud
release: "264"
---
# Edit Splits Layouts

Choose the fields for sales reps to use when managing opportunity splits and opportunity product splits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9349e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e75 ">To edit multiline layouts and page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9349e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In the Object Manager, use the Quick Find box to find **Opportunity Split** or **Opportunity Product Split**. Complete these steps for each object.
2. Click **Page Layouts**, and then select a layout to edit.
3. Open the Multi-Line Layout editor.
    
    ![The editor for an opportunity split page layout, with the Edit Multi-Line Layout link in the top panel highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/salesteam/opportunity_split_multi-line_editor_link.png)
4. In the editor, select fields for sales reps to use when managing splits.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)
    
    Important The multi-line layout for Opportunity Split and Opportunity Product Split doesn’t support rich text fields, multi-select picklists, time, or formula fields. Users can edit those fields on each team member’s splits pages.
    
    In Lightning Experience, considerations for editing inline in a list view also apply to editing splits in the multi-line view.
5. Save your work.

#### See Also

- [Considerations for Inline Editing in a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.basics_customviews_lv_lex_considerations.htm&language=en_US)