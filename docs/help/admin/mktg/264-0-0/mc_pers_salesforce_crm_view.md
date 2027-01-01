---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0492ca8a563cefc3a252d502984c1026dceb95b3e72df354e4fdbbc002c892e
title: Show Personalization Data in Salesforce CRM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_crm_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_crm_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02618a4cf8777d409a9a4e630935103ffef3db90e19580b3fca4887c07ab29f
description: In Salesforce CRM, display data that was shared by Marketing Cloud Personalization. For shared contacts, accounts, and leads, configure the applicable record layout in Salesforce CRM.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Show Personalization Data in Salesforce CRM

In Salesforce CRM, display data that was shared by Marketing Cloud Personalization. For shared contacts, accounts, and leads, configure the applicable record layout in Salesforce CRM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82357e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82357e38 ">To adjust the layout for a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82357e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Change the layout for each object type you share. It’s possible to have more than one layout per object type.

1. In Salesforce CRM, click **Setup** at the top of the page.
2. Use the **Quick Find** search to find **Object Manager**.
3. Select **Object Manager** from the list of search results.
4. Select the object type you want to configure (**Contacts**, or **Leads**, or **Accounts**).
5. Select **Page Layouts**.
6. Select the layout you want to change.
7. Create a section for Personalization data by dragging and dropping the **Section** block to the desired location on the layout.
8. In the **Section Properties** box, name the section, and select other options as necessary.
9. Click **OK**.
10. Drag and drop the fields you want to add to the section.
11. Set field-level security for Personalization fields that any profile accesses. Fields already in the layout are unavailable.
12. Click **Save**.

Change layouts for other object types as necessary.

#### See Also

- [_Salesforce CRM Help_: Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)