---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9a191d6485c63f57da42015f8b18d93a2ebd431d687910a69ded838b8e7ba6
title: Embed Last Account Visit Dashboard in Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_embed_last_account_visit_dashb_in_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_embed_last_account_visit_dashb_in_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96b200ecf283e50b8bb309e7b3571dfcdbf8c300a3ee0ccbd0f0af14399e12a7
description: Access Last Account Visit dashboard directly in Salesforce record pages, and gain data insights at a glance without switching context. When an admin adds the Last Account Visit dashboard component into a record page, users see visualizations and analytics that are relevant to that record. Admins can also configure filters so that the dashboard displays data specific to the record being viewed.
products:
  - Consumer Goods
release: "264"
---
# Embed Last Account Visit Dashboard in Record Pages

Access Last Account Visit dashboard directly in Salesforce record pages, and gain data insights at a glance without switching context. When an admin adds the Last Account Visit dashboard component into a record page, users see visualizations and analytics that are relevant to that record. Admins can also configure filters so that the dashboard displays data specific to the record being viewed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Last Visit Dashboard is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22072e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22072e71 ">To create and edit Tableau Next dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22072e71 ">Tableau Next Analyst permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22072e71 ">To access Lightning App Builder to embed dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22072e71 ">Customize Application user permission</td>

          </tr>
        </tbody>
      </table>

1. On the record page that you want to embed the dashboard in, click the **Setup** icon (gear).
2. **Select Edit Page**.
3. If you have multiple page layouts, open the Lightning App Builder in Setup to see the list of page layouts. Click **Edit** for the page layout that you want to update.
4. From the Lightning App Builder component palette, search for the Tableau Next Dashboard component.
5. Click and drag the **Last Account Visit dashboard** component where you want it to appear on the page. Or select where on the page you want to insert the component, and then choose the Last Account Visit dashboard component.
6. In the Dashboard field, search for and select the dashboard that you want to embed.
7. Optionally, you can configure the size and other settings in the component properties panel. In the Height (px) field, update the value to 1000 (or higher) to make sure the content is fully visible.
8. Optionally, add filters by selecting Add Filter to map record fields to dashboard filters.

After you embed the component, save and activate the Lightning page. When users view a record, the dashboard automatically displays contextual insights and applies any record-specific filters that you configured.