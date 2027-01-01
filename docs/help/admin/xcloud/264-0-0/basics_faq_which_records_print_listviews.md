---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6bacf8f16d9fef73b92db4ca87780237239c592cc1ace16f4b2b7ab65104f3f
title: Print List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_faq_which_records_print_listviews.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_faq_which_records_print_listviews.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65dcc45deb2e312c15c767160422c2618433b1412e9ac9660449f4b81b9bfe93
description: Print standard and custom list views.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Print List Views

Print standard and custom list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13340e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13340e41 ">To print a list view:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13340e41 ">Read on the records in the list</td>
          </tr>
        </tbody>
      </table>

Before you can print a list view, ask your Salesforce administrator to enable list view printing.

In Lightning Experience, click **Printable View** from a list.

In Salesforce Classic, click ![Print](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/printview_elv.png) at the top of the list view that you want to print.

You can print list views for these objects.

- Accounts
- Activities
- Campaigns
- Cases
- Contacts
- Contracts
- Custom objects
- Documents
- Leads
- Opportunities
- Permission sets
- Price books
- Profiles
- Products
- Solutions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note

- Printable View isn’t available for Events, Tasks, the Recently Viewed lists, or related lists. Search results, selected records, and related list quick filters aren’t used when you generate the printable view.
- If the Printable View button doesn’t appear on a supported object, try disabling and re-enabling the Printable View button. In Lightning Experience, from the object management settings for the supported object, go to List View Button Layout. In Salesforce Classic, from the object management settings for the supported object, go to Search Layouts, and then open the List View layout.
- Printable View supports only single-column sorting. If you sort your list view by multiple columns, Printable View reflects only the primary column’s sorting criteria.