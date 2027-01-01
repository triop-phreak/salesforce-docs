---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d1978e64a53be4427640df3549e8d2e3582b023973678aa8ad17c3e1c2acb0
title: Data Model and Architecture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_data_model_arch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_data_model_arch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cacb4e4a162b769bac81053767cfea8995ff2f305bb316ef35b571cc5e654274
description: Visit Management uses multiple objects to support industry-specific requirements while maintaining compatibility with the standard Salesforce data model.
products:
  - Life Sciences
release: "264"
---
# Data Model and Architecture

Visit Management uses multiple objects to support industry-specific requirements while maintaining compatibility with the standard Salesforce data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

For details, see [Visit Management](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/life_sciences_provider_visit_management.htm) in the [Life Sciences Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide).

## Data Model

- **Visit**: A standard object that represents event information such as Account, Place, Planned Start and End Time, and Channel. This object is available across Salesforce clouds.
- **Provider Visit**: An extension object with a strict one-to-one relationship to the Visit object. It stores industry-specific data such as signature status, confirmation flags, and compliance details.

## Execution Data and Derived Relationships

Visit execution uses different data models depending on the type of activity.

Provider Visit Children: A master-detail relationship where the Provider Visit object stores execution details as child records.

- - **Objects**:
        - ProviderVisitProductDetailing (Product Details)
        - ProviderVisitDetailingProductMessage (Messages)
        - ProviderVisitProductDiscussion (Product Discussions)
        - ProviderVisitMarketingItem (Leave-behinds)
        - ProviderVisitRequestedSample (Direct to Practitioner Requests)
    - **Derived lookups**: The child objects contain derived lookup fields to the visit record page. Because of this relationship, the objects function as related lists even though they're children of the Provider Visit object. This structure makes reporting easier and improves their visibility on the Visit record page.

Visit Children: A direct lookup in which transaction and collaboration objects link directly to the standard Visit object. Objects:

- ProductDisbursement (Sample Drops)
- Expense
- Visitor (Internal Attendees)
- PresentationForum (Intelligent Content)

Compliance and signature objects:

- - Digital Signature: Stores the captured signature, timestamp, and audit details and linked to the visit.
    - Compliance Statement Definition: Stores the primary data for disclaimers and agreements.

## Group Visit Structure

A parent-child relationship defines multi-attendee interactions, such as lunch and learns:

- A Parent Visit represents the main event and location.
- Child Visits contain pairs of Visit and Provider Visit records for each attendee. These child records are linked to the primary Parent Visit record by using a self-lookup on the Visit object.

When a rep edits a child visit, the available sections and capabilities differ from the parent visit.

**Child Visit Available Sections:**

- Samples
    - The **Samples** section appears only when the child visit has an active Contact Point Address record that matches the parent visit's address.
- Sample Orders (Direct to Practitioner)
- Marketing Items
- Product Details (when the `CaptureOnlySamplesAndMarketingItems` admin setting is turned off)
- Messages (when the `CaptureOnlySamplesAndMarketingItems` admin setting is turned off)

**Not available on child visits:**

- Presentations — managed at the parent visit level and shared across all attendees
- Compliance Statements
- Follow-up Visit creation

**Header field behavior on child visits:**

- **Account**: Read-only if the parent visit has signed child visits or contains samples. To change the account, delete the attendee and add a new one.
- **Location**: Salesforce determines the location based on the attendee's address. If this address matches the parent visit's location, Salesforce uses the attendee's location ID. Otherwise, it uses the parent visit's location ID.
- **Other fields, including Call Date/Time**: Inherited from the parent visit and read-only.

## User Interface Architecture

Visit Management uses two-page architectures depending on the phase of the visit.

- **Visit Engagement Page**: Use this page to create and edit visits. It contains two side-by-side panels (a sidebar and a form) for real-time visit planning and customer engagement. Use this page on the desktop site and mobile app via a metadata cache to manage customer-facing activities, such as sharing content, detailing products, and disbursing samples. The page is accessible for planned (unsubmitted) visits.
- **Visit Record Page**: Use this page to view visits, including pre-visit planning, post-visit review, and auditing. You configure this standard Lightning record page using the Lightning App Builder. You can also use it to manage non-customer-facing activities, such as adding internal visitors, logging expenses, updating account ratings, completing assessment tasks, and attaching files.

When a rep edits a child visit, the system navigates to the Visit Engagement Page of the parent visit, not the child visit record. If you already submitted the parent visit, an error message appears and prevents the Visit Engagement page from loading.