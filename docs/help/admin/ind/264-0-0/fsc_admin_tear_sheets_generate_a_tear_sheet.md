---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f85bfdc2cc87632ca58a78f5dc35db7c32be163af846ecb4897dde3ba91750a
title: Generate a Tear Sheet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tear_sheets_generate_a_tear_sheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tear_sheets_generate_a_tear_sheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31b84f1d8f53be8a02149a6577659344136d8de67653573b0cf31cebec40dee3
description: Generate the tear sheet by using the sample file-based Server-Side OmniScript.
products:
  - Financial Services
release: "264"
---
# Generate a Tear Sheet

Generate the tear sheet by using the sample file-based Server-Side OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled, OmniStudio Winter '23 or later with DocGen functionality is installed, and OmniStudio Managed Package Runtime setting is disabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d340328e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340328e63 ">To generate a tear sheet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340328e63 ">
              <ul>
                <li>OmniStudio Admin or OmniStudio User</li>

                <li>DocGenDesigner or DocGenRuntime</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Summary Document component, click **New**.
2. Select a template.
3. Click **Next**.
4. Provide a name for the tear sheet.
5. Select the preferred document type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The sample Server-Side OmniScript supports generating tear sheets as Microsoft Word, Microsoft PowerPoint, Microsoft Word and PDF, or Microsoft PowerPoint and PDF documents.
6. Click **Next**.
    
    The tear sheet is generated in few minutes.
7. To preview the generated document, from the component, click the link to the document.
8. To delete a document, from the document’s quick action menu, click **Delete**.