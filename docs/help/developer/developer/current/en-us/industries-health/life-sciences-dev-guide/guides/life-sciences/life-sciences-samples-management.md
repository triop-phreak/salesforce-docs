---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1003a2f2ad7ce68a8df418edf65ff39fff9f305a2bd52dd2ca48cb7cfca51e3d
title: Samples Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-samples-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-samples-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55562424077d43afc0d49c74d18c4406d715bf2b87ca0c3b0ac6b214597316e7
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Samples Management

Enable pharmaceutical companies to efficiently handle and distribute drug samples to healthcare providers. Enhance drug sales and keep healthcare providers informed about the safe and effective use of products, leading to quicker treatments. Track and manage sales representative inventories of samples, ensuring compliance with regulations, and maintaining accurate records of distribution. Effective sample management is crucial for supporting healthcare providers and low-income patients, and ensuring ethical practices and regulatory compliance.

## Sample Inventory Management

Sample Inventory Management streamlines tracking and managing sample inventory to ensure compliance with regulations, accurate record keeping, and adherence to organizational policies. It supports inventory counting and enable sales representatives to maintain accurate and up-to-date records.

![Sample Inventory Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_life_sciences_samples_invt_mgmt.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/inventory-management.html).

## Sample Limits

Support effective sample management by maintaining control over sample quantities and aligning distribution practices with organizational policies. Set boundaries on how pharmaceutical samples are distributed to ensure compliance with regulatory requirements and optimize resource allocation. By implementing predefined sample limits templates, organizations can enforce limits systematically and consistently across different account segments, streamline administrative tasks, ensure regulatory adherence, and prevent over-distribution.

## Product Territory Allocation

Manage the allocation of drug samples to territories and validate against the remaining quantity or maximum disbursement limit to support organizational policies on sample distribution and disbursement.

![Product Territory Allocation entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_sample_limits_prod_terr_allocation_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/sample-limits-and-product-territory-allocation.html).

## Samples Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-samples-management }}

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).
