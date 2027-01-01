---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8401d3ce878ae88c0f75e592f7c77f10b1aca22abe2bb32bf275de59ec0539f
title: Configure Page Layouts and Record Pages for Transfer Credit Reviews
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_page_layouts_and_record_pages_for_transfer_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_page_layouts_and_record_pages_for_transfer_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a42cc645447b146f7538bc100321fb30bad8556de88b1643a78d6fb2550b24e3
description: Add the buttons, fields, related lists, and tabs that staff use to review transfer credit applications and academic review requests.
products:
  - Education
release: "264"
---
# Configure Page Layouts and Record Pages for Transfer Credit Reviews

Add the buttons, fields, related lists, and tabs that staff use to review transfer credit applications and academic review requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87999e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87999e75 ">To set up page layouts and record pages for transfer credits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87999e75 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

1. Configure the case page layout.
    1. From the object management settings for case, go to Case Page Layouts.
    2. Select **Case Layout** or create a new page layout.
    3. Click **Buttons**. Drag Review Document from the palette onto the Case Detail section.
    4. Drag Articulate from the palette onto the Case Detail section.
    5. Click **Fields**. Drag Parent Case from the palette onto the Additional Information section.
    6. Click **Related Lists**. Drag Document Checklist Items from the palette onto the Related Lists section.
    7. Drag Course Credit Transfer Applications and Related Cases from the palette onto the Related Lists section.
    8. Save your changes.
2. Configure the Course Credit Transfer Application page layout.
    1. From the object management settings for course credit transfer application, go to Page Layouts.
    2. Select **Course Credit Transfer Application Layout** or create a new page layout.
    3. Click **Fields**. Drag Review Type from the palette onto the Course Credit Transfer Application Detail section.
    4. Save your changes.
3. Configure the Academic Review Request page layout.
    1. From the object management settings for academic review request, go to Page Layouts.
    2. Select **Academic Review Request Layout** or create a new page layout.
    3. Click **Buttons**. Drag Submit for Approval from the palette onto the Academic Review Request Detail section.
    4. Save your changes.
4. Configure the Academic Review Request record page.
    1. In the App Launcher, find and select **Academic Review Requests**.
    2. Open a record.
    3. Click **Setup**, and then select **Edit Page**.
    4. In Lightning App Builder, click **Add Tab**.
    5. Select Approvals as the tab label, and then click **Done**.
    6. Select the Approvals tab.
    7. Drag and drop the **Approval Trace** and the **Orchestration Work Guide** components onto the tab.
    8. In Lightning App Builder, click **Add Tab**.
    9. Select Equivalency Suggestions as the tab label, and then click **Done**.
    10. Select the Equivalency Suggestions tab.
    11. Drag the **Learning Equivalency Mapping** component onto the tab.
    12. Save your changes and activate the page.