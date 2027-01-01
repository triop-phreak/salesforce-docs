---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c2d30cefd16baef5a0b9bb077493078ad5e59cc67cf19a4c1b1e305db66e8f8
title: Add an Action to Create Visits from Application Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_create_visit_quickaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_create_visit_quickaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6df9d988418b9598524097f26a8a06f2b5b61362b7b4cc7d2f63ab990437837c
description: Add the Create Visit button to business and individual license application pages to easily create a visit for an inspection.
products:
  - Public Sector
release: "264"
---
# Add an Action to Create Visits from Application Record Pages

Add the Create Visit button to business and individual license application pages to easily create a visit for an inspection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27498e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27498e60 ">To create custom buttons or links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27498e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Business License Application**.
2. Under Buttons, Links, and Actions, click **New Action**.
    1. For Action Type, select **Create Record**.
    2. For Target Object, select **Visit**.
    3. For Label, enter Create Visit, and then press Tab to automatically populate the name.
3. Save your changes.
4. Add the Create Visit quick action to the business license application page layout.
    1. Select **Page Layouts**.
    2. Select a business license application layout.
    3. Select **Mobile & Lightning Actions**, and then drag the Create Visit quick action into the Salesforce Mobile and Lightning Experience Actions section.
    4. Save your work.
5. Repeat to create a Create Visit quick action on individual application pages.

#### See Also

- [Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&type=5&language=en_US)