---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98737888581ad3af6c7c018434c9f7476a7bb7c97f0c5bf54a4b8181c6ebd3e5
title: Renew Multi-Root Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/renew-multi-root-policy-using-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/renew-multi-root-policy-using-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dbd48fac4717ef7fd783afbeaa8de25f8272a793946d88f48e4e8485af0ea02
products:
  - Insurance
---

# Renew Multi-Root Policy

Renew a multi-root policy to create a new policy term for the parent policy and all associated child policies. The parent–child policy structure is preserved in the renewed term.

Make sure you have these details before renewing a multi-root policy:

-   The Policy ID of the active parent insurance policy to be renewed.
-   The Pricebook ID required to generate the renewal quote.

1.  Get Policy Context—Retrieve the policy context by using the policy ID through one of the following methods:


    -   Make a GET request to the [Insurance Policy Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_get_policy.htm) Connect API.
    -   Use the [Get Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_get_insurance_policy.htm) invocable action.
    Returns the context required to generate the renewal quote.

2.  Create Renewal Quote—Use the policy context to create the renewal quote by using one of the following methods:


    -   Make a POST request to the [CreateUpdateQuote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) Connect API.
    -   Use the [Create Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action and specify the `contextId` and `pricebookId`.
    Creates a renewal quote associated with the active policy.

3.  Modify Renewal Quote (Optional)—Configure changes to the renewal terms by making a PATCH request to the [CreateUpdateQuote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_quote_details.htm) Connect API with the desired updates.

    **note:** For multi-root policies, ensure pricing is recalculated across all root products to accurately compute aggregate totals and prorated term premiums.

4.  Renew Multi-Root Policy—Use the updated context to renew the policy by using one of the following methods:


    -   Make a POST request to the [Multi-Root Policy Renewal](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_policy_multi_root_renew.htm) Connect API.
    -   Use the [Renew Multi-Root Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_renew_multi_root_insurance_policy.htm) invocable action.

-   Returns an Async Request ID in the response to track the job status.
-   Creates a new parent policy record and corresponding child policy records for the new term.
-   Creates a corresponding transaction record for each child policy. In addition, creates a parent policy transaction that represents the rolled-up premium from all associated child policy transactions.
-   Consolidates financial details at the parent policy level.

