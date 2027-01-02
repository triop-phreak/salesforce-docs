---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 644cd5ccebba440e7db04914e34ed8a709dd080b899447f6ec99d345f2c45fb7
title: Migrate to Standard Cart APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-migrate-to-std-cart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-migrate-to-std-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8394a9c6abf4cc68f2a517e50dfb8ecbfcec00667a634cd112d773c13846f86
products:
  - Industry Solutions
---
# Migrate to Standard Cart APIs

The structured migration process involves these phases. This approach ensures a seamless transition to Standard Cart APIs by validating changes in a Sandbox environment before deploying them to Production. Users can follow this phased approach, to minimize risks, enhance system performance, and leverage advanced features for improved efficiency and scalability.

- [Evaluation Phase](#evaluation-phase)
- [Implementation Phase](#implementation-phase)

## Evaluation Phase

The evaluation phase is critical for understanding the benefits of transitioning to Standard Cart APIs and ensuring compatibility with existing functionalities. This phase involves assessing performance improvements, available features, and designing an implementation strategy tailored to specific business needs.

### Understand the Value of Standard Cart APIs

Migrating to Standard Cart APIs offers these advantages.

- **Better Performance and Thresholds**: Standard Cart APIs are optimized for efficiency, offering improved response times, scalability, and handling higher transaction volumes without performance degradation.
- **Exclusive Features and Roadmap**: Standard Cart APIs provide access to advanced capabilities and continuous enhancements, ensuring alignment with future technological advancements and platform updates.

### Evaluate Feature Compatibility

Before proceeding with migration, it is essential to assess the compatibility of existing features with Standard Cart APIs:

- **Check Supported Features**: Identify which current functionalities are supported by Standard Cart APIs and determine whether any modifications or alternatives are required. See [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md) and [Known Limitations](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md). Product attachments on cart line items are not supported with Standard Cart APIs or LWC Cart.
- **Identify Standard vs Classic APIs**: Only the APIs listed in [Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.md) run on the Standard path. Other Cart APIs continue to run on Classic Apex. See [Cart APIs vs Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-cart-based-apis-for-industries-cpq.md#cart-apis-vs-standard-cart-apis).
- **Future Roadmap Considerations**: Evaluate upcoming enhancements and new capabilities in Standard Cart APIs to align with long-term business objectives and avoid potential rework.

### Design and Estimate

A well-structured migration plan ensures minimal disruption to business operations:

- **Identify Relevant Standard Cart APIs**: Determine which APIs are applicable for the use cases specific to the business. See [Standard Cart APIs Usage Examples](https://developer.salesforce.com/docs/industries/cme/guide/stdcart-api-examples.html).
- **Evaluate Benefits and Feasibility**: Assess the expected gains in terms of performance, scalability, and ease of maintenance to justify the migration effort.

## Implementation Phase

The implementation phase is divided into these two major stages.

1. [Sandbox Migration Steps](#sandbox-migration-steps): For initial testing and validation.
2. [UAT/Production Migration Steps](#uat-or-production-migration-steps): For final deployment and production rollout.

### Sandbox Migration Steps

1. Enable JSON Attribute V2 Schema (prerequisite).

   Ensure that JSON Attribute V2 Schema is enabled before proceeding with further changes. See [JSONAttribute v2 Schema Upgrade Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&language=en_US&type=5).

2. Review interfaces and implementations.

   Analyze and update implementation class names and interfaces that are compatible with Standard Cart APIs. See [Interfaces and Implementations](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.html#interfaces-and-implementations).

3. Update Attribute-Based Pricing

   Modify the existing pricing logic to align with the attribute-based pricing model in Standard Cart APIs. See [Set up Attribute-Based Pricing](https://developer.salesforce.com/docs/industries/cme/guide/comms-set-up-attribute-based-pricing-cart.html).

4. Handle changes to response

   Ensure that any modifications in API response formats are accounted for in dependent systems to avoid integration issues. See [Changes to Response](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.html#changes-to-response).

5. Move customizations

- If there are any custom hook implementations, make the necessary updates.
  - Use [Field Mappers](https://developer.salesforce.com/docs/industries/cme/guide/use-field-mappers-cart-document.html) to add and manage custom fields, ensuring they are properly integrated.
  - Update any existing hook implementations using the [CPQ Cart Document](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.html) to align with Standard Cart APIs.
  - Because not all APIs have migrated to the Standard Cart framework, custom implementations must accommodate both Classic and Standard Cart flows and switch dynamically based on context.

6. Enable Standard Cart APIs

   Activate the necessary Standard Cart APIs to replace legacy implementations. See [Enable the Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/enable-standard-cart-apis.html).

7. Execute the administration tasks.

   Complete the required configuration updates and administrative tasks to support the migration. See [Execute the Administration Tasks](https://developer.salesforce.com/docs/industries/cme/guide/execute-administration-tasks.html).

8. Validation

   Conduct thorough testing in the Sandbox environment to verify that all functionalities work as expected before moving to production.

### UAT or Production Migration Steps

1. Enable JSON Attribute V2 Schema (prerequisite).

   Ensure that JSON Attribute V2 Schema is enabled in the production environment before proceeding. See [JSONAttribute v2 Schema Upgrade Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&language=en_US&type=5).

2. Deploy Sandbox/UAT changes in Production.

   Migrate the tested configurations and changes from Sandbox/UAT to the production environment through the existing deployment process.

3. Enable Standard Cart APIs.

   Activate the Standard Cart APIs in the production environment. See [Enable the Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/enable-standard-cart-apis.html).

4. Execute the administration tasks.

   Complete the required configuration updates and administrative tasks to support the migration. See [Execute the Administration Tasks](https://developer.salesforce.com/docs/industries/cme/guide/execute-administration-tasks.html).

5. Validation

   Conduct thorough testing in the Production environment to verify that all functionalities work as expected before moving to production.
