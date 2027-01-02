---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ef9548757ce5129cdbdb525517ea9c5dd6126ee21013642e70e3dfddbd69f87
title: OutboundEngagementTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/referral-api-objects-outboundengagementtemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-api-objects-outboundengagementtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 578cfc8913707cc2253cd67548e292bcddad3c36a55afe7b9cdf3c447c3901bf
products:
  - Marketing
---

# OutboundEngagementTemplate

Each row represents a reusable template that defines the content, structure, and delivery settings for automated or manual outbound communications, such as emails and messages, to customers or prospects. Use it to standardize and personalize outreach across sales, service, and marketing processes. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `BusinessArea`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Specifies the business area that the outbound engagement template is for.

Possible values are:

-   `Banking`
-   `Insurance`
-   `Loyalty Promotional`
-   `Loyalty Transactional`

The default value is `Banking`.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the record

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `Purpose`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Specifies the business purpose of the outbound engagement template.

Possible values are:

-   `Promotion`
-   `Re KYC`

The default value is `Promotion`.

### `Status`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status whether it is Draft, Published

Possible values are:

-   `Draft`
-   `Published`

### `TargetName`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort

**Description:** The name of the page that the outbound engagement template is for.

### `TargetType`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Specifies the type of page that the outbound engagement template is for.

Possible values are:

-   `HomePage`
-   `Implicit`
-   `ListPage`
-   `RecordPage`

### `TemplateCategory`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Specifies the category of the outbound engagement template.

Possible values are:

-   `ActionableList`
-   `CampaignMember`
-   `Event`
-   `Segment`

### `TemplateDescription`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The description of the outbound engagement template.

### `TemplateDeveloperName`

**Type:** string

**Properties:** Create, Filter, Group, Sort

**Description:** The developer name of the outbound engagement template.

### `TemplateName`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the outbound engagement template.

### `TemplateReferenceRecordId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The resource for which the outbound engagement template is created.

This field is a polymorphic relationship field.

**Relationship Name:** TemplateReferenceRecord

**Refers To:** Campaign

### `TemplateSubcategory`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Specifies the subcategory of the outbound engagement template.

Possible value is:

-   `OnDemandFlow`

### `TemplateType`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Specifies the type of the outbound engagement template.

Possible values are:

-   `Campaign`
-   `Flow`

### `UsageType`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Specifies the Salesforce product that the outbound engagement template belongs to.

Possible values are:

-   `AppointmentManagement`
-   `Assessment`
-   `Custom`
-   `GlobalPromotions`
-   `HealthEngagement`
-   `LoyaltyManagement`
-   `ManagedEventParticipants`
-   `OfferManagement`
-   `RecruitmentManagement`
-   `ReferralManagement`
-   `ReferralMarketing`

