---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc18bea8c9fb4627c62c11ed0a419f4002703b5fccca484ee5e1610d952a4095
title: Search for Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_search_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_search_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b29ab3be1838c9b05363a9684368d2b3c521b18ef10c001a58765a956f0665
description: Use the Search tab to search for records.
products:
  - Field Service
release: "264"
---
# Search for Records

Use the Search tab to search for records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135649e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135649e75 ">To access the Search tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135649e75 ">
              <p>Custom Applications for Field Service Mobile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Lightning SDK for Field
                Service Mobile</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you can’t see the Search tab, ask your Salesforce admin for help.

1. From the Field Service mobile app, open the search tab.
    
    ![Search tab in the app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/search_tab.png)
2. Enter a search term or use the barcode scanner.
    
    The search results show only the first 50 records that were modified in the last 2 years, based on the last modified field on the record. Older results aren’t shown.
3. To apply filters and determine how the results are sorted, tap the filter icon.
    
    ![Search filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/search_filters.png)
4. To determine how the results are sorted, tap **Sort By**.
    
    You can sort the results by Last Modified, First Modified, A–Z, and Z–A. Objects that have Latitude and Longitude fields (Service Appointment, Work Order, Work Order Line Item, and Asset) can also be sorted by Closest Location and Furthest Location.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note When you sort by distance, the 50 last modified records are loaded and only then sorted according to distance, and it’s possible that you can’t see the most accurate results. For example, if you sort service appointments according to Closest Location and the service appointment with the shortest distance hasn’t been modified recently, it’s possible that it doesn’t appear in the results.
5. To search in a different object, tap **Type**.
6. To search for a specific field value, tap **Add Filter** to select a field and a value.
7. To see more details about the results, tap **Expand All**.
8. When you find the result that you were looking for, tap it to open the record.

#### See Also

- [Set Up the Search Tab in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_search.htm&release=264.0.0&type=5 "Let mobile workers search for records in the Field Service mobile app.")