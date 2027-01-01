---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55125623407bf194550a46f78104a8231879d81a740683c82a0d1ce76bcfc7f2
title: Import Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_users_import_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_users_import_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6da83e06f715af05a9a06bc9044633881ac2a19a17013a09e4f1ac1dfa73804
description: You can create or update up to 50 users at once by importing a CSV file.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Import Users

You can create or update up to 50 users at once by importing a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59814e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59814e56 ">To import users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59814e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note User import isn’t available in business units that use Salesforce User Sync.

Before you begin, make sure that your import file meets these criteria.

- UTF-8 encoded to preserve special characters
- Contains a header row with First Name, Last Name, and Email Address headers, at minimum
- Smaller than 100 MB

These headers are accepted in import files.

- Email Address (required)
- First Name (required)
- Last Name (required)
- CRM Username (required)
- Job Title
- Password Expires (Yes or No)
- Phone Number
- Role
- Tags
- URL

1. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
2. Click **Import Users**.
3. Click **Choose File**, and select the import file.
4. Click **Next**.
5. Map the fields.
6. Select a time zone. This setting applies to all users that you’re importing.
7. Verify that single-sign on is selected.
8. When finished configuring the import, click **Next**.
9. Review your import, then click **Confirm & Save**.

When your import is finished, you receive an email confirmation.