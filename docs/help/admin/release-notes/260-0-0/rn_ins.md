---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c64acf0707749572d23d88cd415b6d977b79f85e8c7dc6fad90d2ce055da55
title: Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_ins.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ins.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40740dac6dc7e445436f8d0e1306d63c28ac06cc26304671235fa00fe4f2528a
description: Use Digital Insurance capabilities in your existing org along with the Insurance managed package or Insurance CRM. Optimize policy issuance, renewals, endorsements, and cancellations with complete versioning. Manage the end-to-end agency billing workflow with greater accuracy, automation, and financial control. Boost sales efficiency with unified multi-root quoting. Help users compare insurance products side by side and select an optimal plan. Apply policy limits over more flexible durations, automatically cap payments at the lowest remaining limit, and authorize and track ex-gratia payments.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Insurance

Use Digital Insurance capabilities in your existing org along with the Insurance managed package or Insurance CRM. Optimize policy issuance, renewals, endorsements, and cancellations with complete versioning. Manage the end-to-end agency billing workflow with greater accuracy, automation, and financial control. Boost sales efficiency with unified multi-root quoting. Help users compare insurance products side by side and select an optimal plan. Apply policy limits over more flexible durations, automatically cap payments at the lowest remaining limit, and authorize and track ex-gratia payments.

- **[Use Digital Insurance Alongside the Insurance Managed Package or Insurance CRM](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_coexistence.htm&release=260&type=5)**  
    Launch new products faster on the flexible Digital Insurance platform while you manage existing products, policies, and claims in the same org. Eliminate the overhead of administering separate orgs or rebuilding custom integrations extensively. Manage products, quotes, policies, and claims using solution-specific workflows and keep the transactional data, metadata, and automations segregated based on the originating solution. Although Digital Insurance can coexist with Insurance CRM or the Insurance managed package, these solutions don't interoperate.
- **[Accelerate Sales with Unified Multi-Root Insurance Quoting](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_policy_admin_multi_root.htm&release=260&type=5)**  
    Create a single, comprehensive quote that includes multiple root products, such as Auto and Home. Captive agents can configure and price several products together and present them as a single offering. All lifecycle operations are managed at the parent policy level, and premiums and taxes aggregate from each child policy to deliver a consolidated financial overview. Use the multi-root issuance API (or invocable action) to create the parent and child policies upon quote acceptance. Manage subsequent renewals and endorsements at the parent policy level using the corresponding multi-root APIs or invocable actions.
- **[Agency Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_agency_billing_container.htm&release=260&type=5)**  
    Manage the end-to-end agency billing workflow with greater accuracy, automation, and financial control across invoicing, payments, journals, and collections.
- **[Enable Comparative Rating and Multiple Plan Selection](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_product_selection_lwc.htm&release=260&type=5)**  
    The Product Selection Lightning Web Component for Omnistudio allows end users to effortlessly compare multiple rated insurance products and choose the optimal plan directly within a guided Omniscript flow. Quickly compare up to three different root products side-by-side to understand variations in coverages and pricing. This component passes multiple rating inputs to the Insurance Rating API, which rates several root products and returns the calculated premiums and details. The UI displays product cards showing the premium and taxes for each option.
- **[Validate Complex Configurations with Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_constraint_rules_engine.htm&release=260&type=5)**  
    With Constraint Rules Engine (CRE), use constraint-based logic to validate complex product configurations. This feature supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model. For Insurance, Constraint Rules Engine is currently only supported for exclusions, clauses and configuration rules.
- **[Simplify Quoting and Policy Configuration through Guided Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_product_configuration_lwc.htm&release=260&type=5)**  
    With the Product Configuration Lightning Web Component, users can immediately see how policy attribute changes affect the premium, enabling efficient, real-time quote generation. This component for Omnistudio accepts multiple rating inputs and calls the Insurance Rating POST and PATCH APIs to update attribute values for specific coverages.
- **[Track Policy Limits with Flexible Duration Types](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_track_policy_limits.htm&release=260&type=5)**  
    Reset policy limits at the end of a calendar year or on a specific override date, or enforce lifetime limits that don’t reset. Previously, you could only reset limits at the end of a policy term.
- **[Cap Payments at the Lowest Limit for Loss Claims](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_cap_loss_payments.htm&release=260&type=5)**  
    Adjusters can now determine the correct payable amount without manual calculations before they request approvals. Enforce the lowest remaining limit, and track consumption across sub-coverage, coverage, and policy levels for loss-type payments. Prevent failed payments, recalculations, and messy audit trails.
- **[Revise Claim Coverage Payment Details to Make Corrections](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_revise_claim_payments.htm&release=260&type=5)**  
    Edit details such as the payee or the claim amount for a claim coverage payment. Calculate the new adjusted amount and update the limit tracking for accurate audit trails. Previously, you deleted a claim coverage payment detail record and created a new one to update details.
- **[Issue Ex Gratia Payments for Loss Claims](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_ex_gratia_payments.htm&release=260&type=5)**  
    Authorize exceptional payments for loss claims that exceed the policy or coverage limits. Track ex gratia payments for auditability while capping consumption at the remaining limit. Handle special circumstances and maintain positive customer relations without manual workarounds or negative balances.
- **[Copy Data Between Nodes in a Pricing Procedure](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_copy_data_between_nodes.htm&release=260&type=5)**  
    Gather the required data for price calculations by copying attributes to a node from its parent, child, or other related nodes. Previously, you could only aggregate numerical attributes from related nodes as a workaround but couldn’t access the text attributes. For example, when calculating the premium for collision coverage, add attributes from the product, vehicle, and driver nodes to the coverage node to compile the data for the calculation.
- **[New and Changed Objects in Insurance](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_new_changed_objects.htm&release=260&type=5)**  
    Do more with the new and updated Insurance objects.
- **[New and Changed Connect REST APIs in Insurance](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_connect_api_resources.htm&release=260&type=5)**  
    Create billing schedules from insurance policy transactions to generate financial records for policy lifecycle events. Modify claim coverage payment details, recalculate loss item adjustments, and process ex gratia payments to accelerate claims resolution and maintain financial accuracy. Evaluate plan eligibility for group census members to support accurate enrollment decisions. Use the multi-root policy APIs to create and manage multiple root and child policies under a single parent policy, improving flexibility in policy administration. With the insurance quoting API, generate rating input details to streamline product rating processes, improving operational efficiency.
- **[Changed Connect REST API Request Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_api_requests.htm&release=260&type=5)**  
    Use the new properties in insurance to specify the sub-coverage during calculating adjustments for a loss item, provide either the date or both the date and time of reported loss. Simplify the policy renewal process in insurance brokerage by removing the requirement to explicitly specify whether a renewal is with the same carrier.
- **[Changed Connect REST API Response Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_api_responses.htm&release=260&type=5)**  
    Use the new properties in Insurance to track the claim loss date, see the rule set evaluation results during multi-root policy processing, and track the start and end dates for the standings evaluation period.
- **[New Connect in Apex Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_connect_in_apex_classes.htm&release=260&type=5)**  
    Use the new methods to manage multi-root insurance policies, claims, and billing schedules.
- **[Changed Connect in Apex Input Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_in_apex_input_classes.htm&release=260&type=5)**  
    Learn more about the new and changed properties in the existing input classes.
- **[Changed Connect in Apex Output Classes](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_in_apex_output_classes.htm&release=260&type=5)**  
    Learn more about the new and changed properties in the existing output classes.
- **[New Invocable Actions in Insurance](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_new_invocable_actions.htm&release=260&type=5)**  
    Use the new invocable actions in Insurance to create and manage multi-root insurance policies, claims, and group census members and their associated insurance plans.
- **[New Metadata Types in Insurance](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_policy_new_metadata_types.htm&release=260&type=5)**  
    Learn more about the new metadata types in Insurance.