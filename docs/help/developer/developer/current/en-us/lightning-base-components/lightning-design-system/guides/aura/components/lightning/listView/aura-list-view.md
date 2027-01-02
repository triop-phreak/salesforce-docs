---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c332d9a24427dde34d85480e9d83d131ec6eea6bb02bffda1a6edb6feebfb43
title: List View (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/listView/aura-list-view.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-list-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40c49c6ec4eb7d1245da360ea06aa2bb60b37156a86efb11595b83ed3405e912
products:
  - Salesforce Platform
---
# List View (Beta)

**`lightning:listView`**

Displays a List View of the specified object. This component requires API 42.0 and later.

For Aura components only. For LWC development, use [`lightning/uiListsApi`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-ui-lists-api.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


**note:** `lightning:listView` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:listView` component represents a list view of records that you own or have read or write access to, and records shared with you. They also include records owned by or shared with users in roles below you in the role hierarchy. You can see only the fields that are visible according to your page layout and field-level security settings.

To create a list view, specify which object to render with the `objectApiName` attribute and which list view to use with the `listName` attribute. The list view doesn't require additional Apex controllers or Lightning Data Service to display record data.

This example displays a list view of Accounts with five rows. Each time "Load More" is clicked, five more rows are loaded and appended.

The action bar isn't shown at the top of the component and the per-row actions are also hidden. However, the search bar, mass inline editing and inline editing of individual cells are available.

```html
<lightning:listView
  aura:id="listViewAccounts"
  objectApiName="Account"
  listName="AllAccounts"
  rows="5"
  showSearchBar="true"
  showActionBar="false"
  enableInlineEdit="true"
  showRowLevelActions="false"
/>
```

## Usage Considerations

Links outside of Lightning Experience and Experience Builder sites appear as hyperlinks but don't navigate to the link target. This is a known limitation that will be addressed in a future release.

`lightning:listView` supports the following features:

- Inline editing
- Mass inline editing for single record types
- Resizing and sorting of columns
- Search
- Text wrapping
- Loading of additional rows

You can configure inline editing. Other features aren't configurable. Additionally, the following features are not supported via the `lightning:listView` UI.

- Creating or deleting of list views
- Modifying of the list view filter
- Switching to other list views

If an invalid `objectApiName` or `listName` value is used, an error displays.

To retrieve list view names and object API names available in your org for the `listName` attribute, run this SOQL query.

```
SELECT DeveloperName, SObjectType FROM ListView
```

The following objects are supported:

- Account
- Asset
- Campaign
- Case
- Contact
- ContentVersion
- Contract
- Entitlement
- EntityMilestone
- EnvironmentHubMember
- Lead
- MaintenancePlan
- OperatingHours
- Opportunity
- Order
- Product2
- Pricebook2
- Quote
- ResourcePreference
- ReturnOrder
- ServiceAppointment
- ServiceResource
- ServiceTerritory
- ServiceTerritoryMember
- ServiceResourceSkill
- ServiceCrew
- ServiceCrewMember
- ServiceContract
- Shipment
- SkillRequirement
- SocialPost
- Task
- Tenant
- TimeSheet
- TimeSheetEntry
- WorkType
- WorkOrder
- WorkOrderLineItem

Inline edit, row level actions, and the action bar are supported in Lightning Experience, the Salesforce app, and Experience Builder sites only.

If attempting to use these features outside of this context, they are automatically disabled and a warning displays.

On a desktop, this component renders a full list view. On all other form factors, such as a tablet or mobile devices, the component renders a mobile-friendly alternative.



**Specifications**



