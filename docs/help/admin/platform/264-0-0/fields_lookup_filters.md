---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0292c6b89f509f940e35bf09e41975b4ecb0257d1bfe6028a8ae290806b37f38
title: Lookup Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_lookup_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e9cf31795e0e8ae12ee29fe2b8e277f3661dfdb8bc85bdb31e9665ab18e544
description: Improve user productivity and data quality with lookup filters. Lookup filters are administrator settings that restrict the valid values and lookup dialog results for lookup, master-detail, and hierarchical relationship fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lookup Filters

Improve user productivity and data quality with lookup filters. Lookup filters are administrator settings that restrict the valid values and lookup dialog results for lookup, master-detail, and hierarchical relationship fields.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31381e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31381e71 ">To manage lookup filters:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31381e71 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Administrators specify the restrictions by configuring filter criteria that compare fields and values on:

- The current record (source)
- The lookup object (target)
- The user's record, permissions, and role
- Records directly related to the target object

For example, you can:

- Restrict the Account Name field on opportunities to allow only accounts with a record type of Customer, filtering out Partner and Competitor.
- Restrict the Account Name field on opportunities to allow only active accounts.
- Restrict the Contact field on cases to allow only contacts associated with the account specified in the Account Name field on the case record.
- Restrict the Account Name field on cases to allow only users with the International Sales profile to create or edit cases for accounts outside the United States.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip When you define a lookup filter, you can choose from a list of filter criteria that Salesforce suggests. The list is based on the relationships between objects in your org. To see the suggested criteria, select **Insert Suggested Criteria**.

In Salesforce Classic, administrators can make lookup filters required or optional. In Lightning Experience, all lookup filters are required, even if admins specify them as optional in Setup.

- For fields with required lookup filters, values that match the lookup filter criteria appear in the lookup dialog. When editing the record, users can't save invalid values that they type in the field. If a user tries to save an invalid value, Salesforce displays an error message, which administrators can customize.
- For fields with optional lookup filters (Salesforce Classic only), values that match the lookup filter criteria appear in the lookup dialog. To remove the filter and view all search results for the lookup field, users can select **Show all results** in the lookup dialog. Also, optional lookup filters let users save values that don't match the lookup filter criteria without Salesforce displaying any error message.

Lookup filter criteria can compare fields on the source object with different types of fields on the target object as long as the fields are compatible.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Source Object Field Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Compatible Target Object Field Types</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Currency</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency, Roll-Up Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Date</td><td class="slds-cell-wrap" style="vertical-align:top;">Date, Date/Time, Roll-Up Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Date/Time</td><td class="slds-cell-wrap" style="vertical-align:top;">Date, Date/Time, Roll-Up Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Hierarchy</td><td class="slds-cell-wrap" style="vertical-align:top;">Hierarchy, Lookup, Master-Detail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup</td><td class="slds-cell-wrap" style="vertical-align:top;">Hierarchy, Lookup, Master-Detail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Master-Detail</td><td class="slds-cell-wrap" style="vertical-align:top;">Lookup, Hierarchy, Master-Detail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number</td><td class="slds-cell-wrap" style="vertical-align:top;">Number, Percent, Roll-Up Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Percent</td><td class="slds-cell-wrap" style="vertical-align:top;">Number, Percent, Roll-Up Summary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Text, Text Area, Email, URL</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Roll-Up Summary</td><td class="slds-cell-wrap" style="vertical-align:top;">Currency, Number, Date, Date/Time, Roll-Up Summary</td></tr></tbody></table>

## Supported Objects

Salesforce supports lookup filters on relationship fields that point to:

- Accounts
- Assets
- Badges
- Badges Received
- Campaigns
- Cases
- Contacts
- Content Folders
- Contracts
- Endorsements
- Entitlements
- Ideas
- Leads
- Opportunities
- Order Products
- Orders
- Products
- Quotes
- Service contracts
- Skill Users
- Skills
- Social Personas
- Thanks
- User Provisioning Accounts
- User Provisioning Logs
- User Provisioning Requests
- Users
- Work Order Line Items
- Work Orders
- Zones
- Custom objects

- **[Define Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_defining.htm&release=264.0.0&type=5)**  
    Create and define lookup filters. Lookup filter criteria can compare fields of different types as long as they are compatible. Value-based filters are supported in Lightning Experience and Salesforce Classic.
- **[Delete or Deactivate Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_deleting.htm&release=264.0.0&type=5)**  
    Deleting a lookup filter permanently removes it. You can’t recover deleted lookup filters.
- **[View a List of Lookup Filters for a Target Object](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_viewing.htm&release=264.0.0&type=5)**  
    You can quickly see a list of all of the lookup filters that restrict the values of each target object. This is useful when creating similar filters for a target object. Also, lookup filters that reference fields on related objects count against the cross-object reference limit, which is the number of unique relationships allowed for a target object. The Related Lookup Filters list lets you see which lookup filters might impact that limit.
- **[Dependent Lookups](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_dependent_lookups.htm&release=264.0.0&type=5)**  
    A dependent lookup is a relationship field with a lookup filter that references fields on the source object. For example, you can configure the case Contact field to only show contacts associated with the account selected in the case Account Name field.
- **[Considerations for Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes.htm&release=264.0.0&type=5)**  
    Follow these guidelines when creating lookup filters.
- **[Notes on Using Lookup Filters with Person Accounts](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_notes_person_accounts.htm&release=264.0.0&type=5)**  
    If your organization uses person accounts, keep these considerations in mind.
- **[Lookup Filters Best Practices](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_best_practices.htm&release=264.0.0&type=5)**  
    Use these best practices when you create your lookup filter.
- **[Lookup Filter Examples](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_filters_examples.htm&release=264.0.0&type=5)**  
    Various examples for record types, record status, roles, and complex configurations in lookup filters.
- **[Limitations on Lookup Filters](https://help.salesforce.com/s/articleView?id=platform.fields_lookup_limitations.htm&release=264.0.0&type=5)**  
    Keep these limitations in mind when working with lookup filters.

#### See Also

- [Apply Lookup Searches](https://help.salesforce.com/s/articleView?id=ai.search_lookup_lex.htm&type=5&language=en_US)