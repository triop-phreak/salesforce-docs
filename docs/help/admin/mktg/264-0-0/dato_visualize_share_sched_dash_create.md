---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c476636c3783a6801a82801ecee3755a9288957312c333d8a78ec32312b34bf
title: Create a Scheduled Report for a Dashboard Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_share_sched_dash_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_share_sched_dash_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9725cb132eb9fbd6709111c592b76a069e10d6dd09aa41cf766ef6ea4368afc
description: A scheduled report of your dashboard page sends a PNG or PDF file, depending on how you configure the settings.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Scheduled Report for a Dashboard Page

A scheduled report of your dashboard page sends a PNG or PDF file, depending on how you configure the settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19870e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d19870e38 ">To create a scheduled report for a page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19870e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. Go to **Visualize**.
2. Click on the collection, and then select the dashboard page you want to export.
3. Click **Share**.
4. Select **Scheduled Report** to be redirected to the Reports tab. A new report is created for you according to the format you selected.
5. To change the export format, select the format you want from the Export format dropdown list. You can schedule dashboard pages to be exported in these formats: PNG, PDF.
6. Under **Configuration**, the Dashboard and Page are automatically selected for you based on the dashboard page you exported. If you want to export a page that includes Interactive FilterSets, click the **Page** dropdown, and select the layout that includes the interactive filterset you want to use from the **Custom Layouts** section. If you want to export a page with interactive filtersets and later edit the widget layout and save new layouts, use Advanced Export.
7. When you’re done defining your report, save it, or click **Save & Run** to run it.

#### See Also

- [Use Advanced Export](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_share_adv_export.htm&release=264.0.0&type=5 "Advanced export gives you the power to design the layout of your page before exporting it and customizing it for print, presentations, or emails. A layout includes a page’s structure and saved settings so that you can reuse it in the future. You can maintain different layouts based on your use case, including interactive filtersets, and only include relevant materials.")