---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b81de653f6b0ebfa46708bfe71093dc84fa05d470bdf394d8ff018426dabb64a
title: Download CRM Analytics Dashboards as Documents (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_document_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_document_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae2d96f1a3a376c67daae0f361366ec3cdfeab755c441465da8b397b44faa01c
description: Export your CRM Analytics dashboard as a PDF to share your insights. Preserve your applied filters and the active page, and customize the layout with specific page sizes and data options.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Download CRM Analytics Dashboards as Documents (Beta)

Export your CRM Analytics dashboard as a PDF to share your insights. Preserve your applied filters and the active page, and customize the layout with specific page sizes and data options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Document downloads is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34877e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34877e85 ">To download data in tabular format:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34877e85 ">Download CRM Analytics Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Analytics, and then click **Settings**.
2. Select **Enable dashboard saved views**, **Secure image sharing and downloading**, and **Opt into Hyperforce Headless Browser Service**.
3. In the CRM Analytics dashboard, click the **Download** icon ![Download option for document downloads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_download_icon_dashboard.png).
4. Select **Document (Beta)**.
    
    ![Selecting the document download option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_document_downloads.png)
5. Select a standard document size, such as A4, Letter, Legal, or A3.
6. To include the underlying tabular data for dashboard widgets, select **Include Data**. When this option is deselected, the PDF includes only the visual dashboard screenshot.
7. Click **Download as Document (Beta)**.

- **[Considerations and Limitations for Downloading CRM Analytics Dashboards as Documents (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_document_download_considerations_limitations.htm&release=264.0.0&type=5)**  
    Keep these considerations and limitations in mind when downloading CRM Analytics dashboards as documents.