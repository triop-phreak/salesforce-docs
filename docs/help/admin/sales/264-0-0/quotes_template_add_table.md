---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3d11681724dae02b4f4ab4598b0b3d4043d9a3e192d258019fd988828d4f17f
title: Add a List to a Quote Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_template_add_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_template_add_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 810ef4526ee3457d2a9be08679a9a3dd3ffc7c8ea4b802f9feece69a6de26278
description: Arrange and display fields from a quote line item or any other standard or custom object that has a lookup relationship to the quote object. The added list looks like a table, with field names appearing as columns.
products:
  - Sales Cloud
release: "264"
---
# Add a List to a Quote Template

Arrange and display fields from a quote line item or any other standard or custom object that has a lookup relationship to the quote object. The added list looks like a table, with field names appearing as columns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64918e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64918e81 ">To create quote templates: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64918e81 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64918e81 ">To view quote templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64918e81 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

A list can include up to 10 fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note You can’t add lists to the header or footer of your quote template.

1. Drag a list from the palette to the template.
2. Enter a title for the list. To suppress the title from appearing on the template or PDF, select **Hide Title**.
3. In the Object field, select the object whose fields you want to appear in the list.
4. Use the **Add** and **Remove** arrows to move columns from the Available Fields list to the Selected Fields list. Use the **Up** and **Down** arrows to change the order of the columns.
5. Click **OK**.

#### See Also

- [Guidelines for Using the Quote Templates Editor](https://help.salesforce.com/s/articleView?id=sales.quotes_template_customize_docs.htm&release=264.0.0&type=5 "While you’re creating and editing quote templates, refer to key guidelines for additional information.")