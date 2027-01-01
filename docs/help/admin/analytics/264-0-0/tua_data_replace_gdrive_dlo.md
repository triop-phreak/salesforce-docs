---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54328f275bd63af2b42c013cabb0fdc5b621889d18984c227a436d77968e457b
title: Replace the Source File for a Google Drive Data Lake Object (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_replace_gdrive_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_replace_gdrive_dlo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2dbae8303433d134087b973b0547dac95d2c42cff67bf56b9d040c2fb385a02
description: Replace the source file for an existing Google Drive data lake object (DLO) when a file becomes outdated or the owner account is inactive. Select a file from the original Google Drive connection or a different connection without recreating the DLO or its refresh schedule.
products:
  - Tableau Next
release: "264"
---
# Replace the Source File for a Google Drive Data Lake Object (Beta)

Replace the source file for an existing Google Drive data lake object (DLO) when a file becomes outdated or the owner account is inactive. Select a file from the original Google Drive connection or a different connection without recreating the DLO or its refresh schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50485e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50485e56 ">To replace Google Drive data in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50485e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Replace Data in Google Drive is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note You can switch file types, such as from CSV to XLSX, when the replacement file or sheet matches the DLO schema. The source can also use a different file type as long as another DLO isn’t using it. Confirm that the field names and types match the existing DLO schema.

1. Open the data lake object that uses a Google Drive source.
2. Click **Replace Data**.
3. Select the Google Drive connection that contains the replacement data.
    
    Use the original connection or a different Google Drive connection.
4. Select the replacement file or sheet.
5. Review the fields and sample data, then save your changes.
    
    The DLO and its refresh schedule stay in place.