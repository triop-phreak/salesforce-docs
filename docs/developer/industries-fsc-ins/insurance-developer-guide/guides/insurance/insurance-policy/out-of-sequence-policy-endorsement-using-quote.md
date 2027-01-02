---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d2a8c736552e7ff9bdc6fed89fb1d91c26d43d8a62aab5e0f180a9dee560ea3
title: Create Out of Sequence Policy Endorsement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/out-of-sequence-policy-endorsement-using-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/out-of-sequence-policy-endorsement-using-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f60e3c22ceb71b7fc48bb7e3de1322b684f66fa4046c8ebdbade406f387eb91f
products:
  - Insurance
---

# Create Out of Sequence Policy Endorsement

Perform a backdated change on a policy in the past, current, or future policy term, even when another policy version with an effective date later than the endorsement date already exists. The impacted policy versions are canceled and replaced with new, repriced versions that include the change. The premium impact for each affected policy term is captured in an individual out-of-sequence endorsement transaction.

Make sure you have the following details.

-   Policy ID of the active insurance policy to be endorsed.
-   Context ID of the endorsement quote created from the policy version that needs modification.
-   Effective date for the endorsement must fall within a valid policy term.
-   (Optional) FieldSetIds to copy selected fields (policy, asset, participant, coverage) from the cancelled versions to the new versions.

**Example**

If a policy has three active versions (V1, V2, and V3) within a single term, and you need to make a change from an effective date which lies in the tenure of V2. You can prepare the context for OOSE using the Quote API. Get the context from policy V2. Use this context to make changes and create an updated quote with the createUpdateQuote APIs. Retrieve the quote context, and then pass this context to OOSE.

**Important**

When you retrieve the policy context and run a product-rating call, it uses the effective date from the policy context to calculate premiums and taxes. If you later endorse the policy with a different effective date or start date, the endorsed policy still consumes the tax calculations from the earlier product-rating call. To avoid incorrect results, the effective date in the product-rating call must align with the effective date range of the endorsed policy. This ensures that the premiums and taxes are calculated correctly for the endorsement’s term.

This diagram outlines the sequence for creating an out-of-sequence policy endorsement using a quote.

![oose_with_quote](https://developer.salesforce.com/media/insurance-developer-guide/outofseq_endorse_with_quote.png)

1.  **Get Policy Context**—Use the policy ID to get the context either by:


    -   Making a GET request on the [Insurance Policy Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_get_policy.htm) Connect API, or
    -   Using the [Get Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_get_insurance_policy.htm) invocable action.
2.  **Create Endorsement Quote**—Use the policy context to create a renewal quote either by:


    -   Making a POST request on the [Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) Connect API, or
    -   Using the [Create Insurance Quote Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action.
    Specify the `contextId`, `effectiveDate`,and `pricebookId` during the API call.

    A new quote record is generated for the policy renewal.

3.  **(Optional)Modify Endorsement Quote**—If policyholders want to modify the endorsement quote, make a PATCH request on the [Insurance Quote Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_quote_details.htm) Connect API with the required changes.

    An updated, price-adjusted context is returned in the response.

4.  **Submit out of sequence endorsement request**—Use the retrieved context to endorse a policy either by:


    -   Making a POST request on the Out-of-Sequence Endorsement Connect API, or
    -   Using the Create Out of Sequence Policy Endorsement invocable action.
    Specify the `policyId`, `contextId`,and `effectiveDate` and optional details such as custom transaction name, policy name, policy number, and fieldSetIds during the API call.

    This request returns a jobIdentifier that you can use to track the async process through a custom report.

    -   Identifies and fetches the impacted policy versions.
    -   Locks impacted policy versions to prevent any other operation on the impacted policies when the OOSE request is in progress.
    -   Applies deltas (add, update, delete) across all impacted versions and reprices the context.
    -   Unlocks the impacted policy versions and sends a success or failure notification.
    -   Publishes a platform event that subscribers can use for tracking status.

**Expected Results:**

-   Creates a new policy starting from the effective date of the OOSE endorsement.
-   Cancels impacted future versions and replaces them with updated versions.
-   Sets the effective-to date of older versions to endorsementDate – 1 and resets the term premiums and taxes to zero.
-   Recalculates premiums and taxes on the new versions and prorates them based on the endorsement date.
-   Creates a transaction record for each policy term and links it to the original policy version of that term for auditing and financial tracking.

