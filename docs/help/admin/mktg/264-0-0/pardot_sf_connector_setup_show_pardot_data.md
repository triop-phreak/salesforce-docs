---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e3bb32b52a21607c052e914ee9ca13d669fb2b40be73f65047d73390f18a861
title: Show Account Engagement Data in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_show_pardot_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_show_pardot_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ad5755e0396beddb522df2ce674385f43fe28019f11746ab1f72ad286cc277
description: The AppExchange application adds Account Engagement fields and Visualforce pages, but they’re not displayed automatically. To display them, add them to your Salesforce lead and contact page layouts.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Show Account Engagement Data in Salesforce

The AppExchange application adds Account Engagement fields and Visualforce pages, but they’re not displayed automatically. To display them, add them to your Salesforce lead and contact page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80302e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80302e48 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80302e48 ">Customize Application (in Salesforce)</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open a lead or contact page layout for editing.
2. Add the Account Engagement custom fields to the page layout.
    1. Add a section to the layout.
    2. Name the section.
    3. Select **2-Column**, and click **OK**.
    4. Return to the Fields section of the drag-and-drop editor, and scroll right to locate the custom fields.
    5. Drag all the custom fields in to the new section.
    6. (Optional) Drag the Google Analytics fields to the section.
3. Add Account Engagement activities and list membership to your layout.
    1. Add a section to the layout.
    2. Name the section.
    3. Select **1-Column**, and click **OK**.
    4. In the editor, scroll to the Visualforce Pages section.
    5. Drag Pardot Activities, Pardot List Membership, and Pardot Social Data to the new section.
4. Save your work.

Repeat these steps for lead and contact page layouts.