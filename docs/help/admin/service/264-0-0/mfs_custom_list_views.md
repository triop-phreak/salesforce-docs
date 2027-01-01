---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edf0a849b629a672b39a7a960decfa257bf619d0c16e1503474ceaa451801b1a
title: Custom List Views Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_custom_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_custom_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e18535efc359acaebb89699ec583d0e2292d369439661416ae3b3031778762
description: List views are a great way to view, sort, and prioritize the information that is most important to your mobile workers.
products:
  - Field Service
release: "264"
---
# Custom List Views Management

List views are a great way to view, sort, and prioritize the information that is most important to your mobile workers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Viewing Records

In a list view, you can view details about a record by clicking it. You see only the data that you have access to. You can view records that you own, have read or write access to, or are shared with you. List views also include records owned by or shared with users in roles below you in the hierarchy. The fields you see depend on your page layout and field-level security settings.

When you access a tab, the default list view assigned to the object is shown. To switch to a different list view, click the app bar and then select from the available lists.

## Searching List Views

Use the list view search box to search for records in a list view. Click the search box, enter your query, and press Enter. The list view search looks at all searchable fields even if the corresponding columns aren’t shown in the list view. In your search, you can enter any special character except for the % since it’s treated as a wildcard.

## Considerations for Custom List Views

- Custom list view is supported for use only with the Lightning Web Components (LWC) framework. To use custom list views, the user must have the Access Lightning Web Components for Field Service Mobile permission enabled.
- You can view and prime a maximum of 200 records per custom list view.
- To ensure optimal performance of your custom lists:
    - Configure your list view to return the minimum number of records.
    - Avoid using reference fields in the list view.
    - Minimize the number of fields you use on each object.
- Custom lists sorted by Last Modified Date are always ordered newest to oldest, which is standard for all related lists.
- The Recently Viewed list view isn’t supported. When accessed, it doesn’t return records, and an error is returned.
- Limitations apply to what filter configurations are supported. When encountered, no records are returned and an error is shown. Here’s a list of known filters that aren’t supported in mobile list views. Other filters not in this list can apply. 
    - A filter that uses a multiple currency field
    - A filter that uses a locale and org-based date literal, such as
        - THIS\_WEEK
        - THIS\_FISCAL QUARTER
        - LAST\_WEEK
        - THIS\_WEEK
        - NEXT\_WEEK
    - A filter that uses a polymorphic field
    - A filter that uses a number n type date literal, such as
        - LAST\_N\_QUARTERS
        - NEXT\_N\_QUARTERS
        - LAST\_N\_WEEKS
        - NEXT\_N\_WEEKS
        - LAST\_N\_YEARS
        - NEXT\_N\_YEARS
        - N\_DAYS\_AGO
        - N\_WEEKS\_AGO
        - N\_MONTHS\_AGO
        - N\_QUARTERS\_AGO
        - N\_YEARS\_AGO
    - A filter that uses an unsupported scope
    - In some cases, new records aren’t shown on certain custom list views. For example, in a Case custom list view that filters on closed = false, a new offline Case record isn’t shown on the list view because closed isn’t populated. The filtering criteria don’t apply to this record.
    - In some cases, a record created offline doesn’t show all the details in the card for the record. For example, if a contact is created with the first name and last name but the header of the card uses name only. The header can be blank because the name field isn’t populated.
    - Fields that have a reference that could be many different things, a reference to either a group or a user, aren’t supported.

## Performance Considerations

- The number of objects in your database can impact the performance of custom list views.
- The number of fields entered when you’re performing a search can also affect performance.
- Your current network speed can affect the performance of network requests.