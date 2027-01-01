---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed89e484864be3842a46e8dae87cfc887e00918dd695cdf39150786baf8f5310
title: Gather Prospect Data Over Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_progressive_profiling_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_progressive_profiling_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 123424f9f83df6c43334a34bf4cfcbf9057a6d8c6b1b9eff978fc4ee64a05db4
description: Keep your forms short to drive a higher conversion rate by gathering more prospect information over time. Progressive profiling displays fields based on fields that a prospect completed on previous forms.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Gather Prospect Data Over Time

Keep your forms short to drive a higher conversion rate by gathering more prospect information over time. Progressive profiling displays fields based on fields that a prospect completed on previous forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89506e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89506e56 ">To edit forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89506e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Forms page.
    - In Account Engagement, select **Marketing** | **Forms** | **Forms**.
    - In the Lightning app, select **Content** | **Forms**.
2. Open the form you want to edit, and click **Edit form**.
3. In Step 2 (Fields) of the form wizard, edit the field you want to make conditional.
4. On the Progressive tab, select **Show this field only if the prospect already has data in the following field(s)**.
5. Add the fields that you want a value for before showing the conditional field.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Form A displays the Name and Email fields. A prospect submits the form. Form B has Job Title as a conditional field that is set to display when the prospect has entered values for the Name and Email fields. If a prospect views Form B before submitting Form A, the Job Title field isn’t shown.

Repeat the steps for each conditional field.