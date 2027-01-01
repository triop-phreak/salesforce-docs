---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 159d847777b5afe5f5120c38529d24214ee15ce8484797c4b32c1a8caafeecb5
title: Renew Policies with Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_bulk_policy_renewal_with_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_bulk_policy_renewal_with_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a787dcf7feb02411b1c1ba7f9e552d2c87b4e1bd2e0eeac5e42079db510dad1f
description: Use an auto-launched flow to make changes to the policy before renewal.
products:
  - Insurance
release: "264"
---
# Renew Policies with Changes

Use an auto-launched flow to make changes to the policy before renewal.

For bulk quote renewals, this flow is also recommended for updating additional fields, because copying additional fields by using fieldsets isn't supported. For multi-root lifecycle policies, initiate policy modifications during renewal from the parent policy. You can add, remove, and update root products during renewal processing.

1. In Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Auto-Launched Flow (No Trigger)**.
4. Add a text variable to pass the policy ID into the flow.
    1. Add a resource of type Variable.
    2. Enter policyId as the API name.
    3. Select **Text** as the data type.
    4. Select **Available for input**.
5. To retrieve the policy context by using the policyId, use the [Get Insurance Policy invocable action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_get_insurance_policy.htm).
6. Update the context.
    
    - Use custom invocable actions to generate input nodes, if required.
    
    - Use the [Product Rating invocable action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_reprice_product.htm) to update the context values.
7. Create a text variable to return the updated context ID.
    1. Add a resource of type Variable.
    2. Enter contextId as the API name.
    3. Select **Text** as the data type.
    4. Select **Available for output**.
8. Pass the flow name as input to the renewInsurancePolicies invocation action by using the flowAPINameWithNamespace field. This applies to both quote and policy renewals.
9. Save your changes, and activate the flow.