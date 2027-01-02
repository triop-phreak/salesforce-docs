---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f295e392467c594e061e482c275be47a6d25f8c63a86f2e7e6bbd2ab264477
title: Plan Your Collaboration Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/plan-your-collaboration-template/cr-plan-your-collaboration-template.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-plan-your-collaboration-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13e97f198a200ee5118e33e448e27d5b7c6ecc3481e4c8ca065e2faeb8f3bd86
products:
  - Data 360
---
# Plan Your Collaboration Template

As a clean room provider, plan the use cases you want to include in your collaboration templates. A collaboration template defines the metadata attributes, queries, and terms that govern a clean room collaboration.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## Choose the Use Cases to Support

Data 360 clean rooms offers predefined collaboration templates for these use cases:

- [Segment Overlap](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_segment_overlap_use_case.htm&type=5)
- [Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_activation_use_case.htm&type=5)

You can also build custom templates to support these use cases:

- **Unified clean room:** Match customer records and collaborate on data with multiple partners in a secure, shared environment without exposing sensitive information.
- **Campaign attribution:** Trace conversions to specific campaigns to measure the direct impact of marketing efforts on consumer actions.
- **Provider segment profile enrichment:** Enhance existing audience segments with third-party demographic, behavioral, and purchase data to build fuller customer profiles.
- **B2B account-based attribution:** Map the enterprise buying journey to see which specific account-level interactions drive closed revenue.
- **Audience overlap and affinity index:** Measure how much your audience overlaps with a partner's, and rank the shared interests or brand preferences that set them apart.
- **Goal-based insights and conversion signal analysis:** Evaluate customer conversion data against business objectives to identify bottlenecks and optimize funnel performance.
- **Incrementality and lift measurement:** Measure the actual business impact of campaigns by comparing the behavior of ad-exposed audiences against an unexposed control group.
- **Segment discovery and provider catalog:** Browse a data partner’s available audience catalog to identify high-value segments for prospective collaborations.
- **Retail purchase intelligence:** Combine customer transaction records with detailed store-level receipt data to analyze exact product combinations and shopping habits.
- **Address verification and enrichment:** Standardize, validate, and add location details to physical addresses for reliable delivery and accurate geographic targeting.
- **Signal scoring and profile append:** Use external behavioral signals to predict a customer's likelihood to convert, then add those propensity scores to their profile.

## Choose a Template Type

If you use a Salesforce-provided template, you can collaborate on only one use case per collaboration. To offer peer-to-peer collaborations with a trusted partner, use a Salesforce-provided collaboration template.

Create custom templates to support use cases not supported by Salesforce-provided templates. If you use custom collaboration templates, you can include multiple use cases in a template and multiple queries under each use case. See [Custom Collaboration Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collaboration_templates.htm&type=5).

Use the [Custom Collaboration Template Sample JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&language=en_US&type=5) to configure and validate a custom JSON template for your chosen use case. Upload the template when you create the clean room package.
