---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20be87c246f07c881ef04bd11f0a989cd0c5286ef3d7a52d1996f14ecaec40e9
title: GUID Design and Usage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-guid-design-concept.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-guid-design-concept.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 704b30c0fc3e06abd9cb17b8b6888183cf503c4fafc2fb6519aa823cff5551fd
products:
  - Revenue Cloud
---

# GUID Design and Usage

The format and values of the Global Unique ID (GUID) are up to you. Here's some guidance on what makes a good versus poor GUID for deployment tracking.

The format and values of the GUID itself are up to you. Here's some guidance on what makes a good versus poor GUID.

A good GUID design includes these characteristics.

-   Immutable
-   Unique globally
-   Non-translatable
-   A single key
-   Generated programmatically, and not manually

Poor GUID design includes these characteristics.

-   Record Name field (mutable)
-   Combination of mutable attributes such as Name + Version + Sequence
-   Concatenated keys
-   Conditional keys (Pricebook + Product OR Pricebook + Product + ISO Code)

## Populate a GUID

Once you have created the GUID field on all the Salesforce objects related to your deployment plan, you're ready to populate the field with data.

Add the GUID column to your import spreadsheets or import file definitions. Populate the field with the GUID format you've chosen. Now, you're ready to use the GUID in your deployment process.

**important:** You must populate the GUID field not only at the beginning of your deployment process, but you must also populate it for any new records you generate along the way.

## Usage of GUID in the Deployment Cycle

The GUID is the cornerstone of your deployment and data migration strategy. During the deployment process, leverage the GUID for accurate upserts and data mapping. When migrating data records from one org to another, your deployment method must use the GUID as the external ID field for lookup and matching. This practice ensures that updates are applied precisely to the correct record, preventing data duplication or corruption.

In the event of a deployment failure or a post-deployment data issue, administrators can use the GUID to quickly and confidently locate the problematic records in all orgs for precise auditing and troubleshooting.

![Usage of GUID in the Deployment Cycle](https://developer.salesforce.com/media/revenue-management/deployment_GUID_Usage.png)

## Non-Extensible Objects

A few Revenue Management objects are protected, and therefore non-extensible. You can't add a GUID field to these objects. Instead, create an external reference table to store your GUID. Use this reference table to track the non-extensible object throughout your deployment process.

