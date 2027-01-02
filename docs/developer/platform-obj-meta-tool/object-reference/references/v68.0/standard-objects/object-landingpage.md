---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 581b9f31a866c50c2a204da82fdaf225856dcf522b4773e8eeb6f291f5b52dae
title: LandingPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-landingpage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-landingpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da1e4620e8049a09e5258100fc62df185115207fc232946ae2b77436ac18b3f9
products:
  - Salesforce Platform
---
# LandingPage

Represents an Account Engagement landing page. A landing page is a web page that a visitor reaches after clicking a link or advertisement. Landing pages can be created in Account Engagement and synced to Salesforce or created on the Landing Page object in Account Engagement Lightning App.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, your org must use Account Engagement and users need the CRM User or Sales User permission set. To create, update, or delete a builder landing page, the Use Account Engagement Content Experience permission set is required.

## Fields

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related campaign.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### ContentLastSaved

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The date and time of the last time someone changed and saved the landing page Name, Campaign, Content, IsHideFromSearchEngineIndex, or Vanity URL fields.

### ContentLastSavedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The user who last changed and saved the Content body. This is a relationship field.
- **Relationship name:** ContentLastSavedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### FallbackUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The URL used to redirect viewers after the landing page is unpublished.

### FooterCode

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0
- **Description:** `<Script>`, `<style>`, and `<link>` code added before the landing page’s closing body tag.

### FormErrorRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of errors made on the landing page form. Calculated as total errors divided by total views.

### FormSubmissionRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of form submissions based on the total number of landing page views.

### HeaderCode

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0
- **Description:** `<Script>`, `<style>`, and `<link>` code added to the head tag of the landing page.

### IsHideFromSearchEngineIndex

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the landing page is hidden from search engine indexing. The default value is `false`.
- **Default value:** false

### LandingPageContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Relationship name:** LandingPageContent
- **Relationship type:** relationship
- **Refers to:** LandingPageContent

### LastPublished

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The date and time of the last time someone published the landing page.

### LastPublishedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The user who last published the landing page. This is a relationship field.
- **Relationship name:** LastPublishedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the landing page.

### PardotAsset

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PardotExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PardotTenant

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0

### PublicLink

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The URL where the landing page is available.

### Source

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Indicates where the landing page was created. The default value is `Salesforce`.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Indicates the state of the landing page: `Draft`, `Published`, or `Published (Changes Pending)`. The default value is `Draft`.

### TotalFormErrors

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of times a visitor or prospect enters an invalid email address or leaves a required field blank on a landing page form.
- **Default value:** 0

### TotalFormSubmissions

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of times a form on the landing page has been submitted.
- **Default value:** 0

### TotalTrackedLinkClicks

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of times prospects clicked a link on the landing page’s thank you page.
- **Default value:** 0

### TotalViews

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of times visitors and prospects viewed your landing page. This total includes multiple views from the same person.
- **Default value:** 0

### UniqueFormErrors

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of individual visitors and prospects who made an error on the form. This metric doesn’t include multiple errors from the same person.

### UniqueFormSubmissions

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of individual visitors who submitted a form on the landing page. This metric doesn’t include multiple submissions from the same person.
- **Default value:** 0

### UniqueTrackedLinkClicks

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of times a prospect clicked a link on the landing page’s thank you page. This metric doesn’t include multiple clicks of the same link.
- **Default value:** 0

### UniqueViews

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of individual visitors and prospects who viewed your landing page. This metric doesn’t include multiple views from the same person.
- **Default value:** 0

### VanityUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The custom path that’s appended to tracker domains to create a vanity URL. This field doesn’t support scheme or domain values.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LandingPageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [LandingPageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

