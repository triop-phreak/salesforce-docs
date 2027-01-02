---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6fba29feda458df5e81dc95d730d36bce6e0c93b0d58a70bca83e795c4b75c0
title: Endorse Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/endorse-policy-without-using-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/endorse-policy-without-using-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c55b55107b7a18e91fd9cd13d2b8f396d1486f8a126f2efb2f59485d743f02
products:
  - Insurance
---

# Endorse Policy

Policy endorsement, also known as a Mid-Term Adjustment (MTA), is a process where you change an active insurance policy. The endorsement process changes the policy version and the premiums. This user journey shows you how to endorse a policy when Salesforce's quoting capabilities aren't used.

Make sure you have these details.

-   Policy ID of the active insurance policy to be endorsed.
-   Details of the modifications to be made, such as changes to coverages, limits, and deductibles.

This diagram outlines the sequence of endorsing a policy, where any changes are initially processed through the Rating API to generate a price-adjusted context. The context contains the calculated premium and other relevant details that are required to endorse the policy. This process bypasses the need for a formal Salesforce Quote record for pricing.

![A flow diagram representing the user journey for endorsing a policy by using the Rating API.](https://developer.salesforce.com/media/insurance-developer-guide/endorse_policy_without_quote.png)

1.  **Get Policy Context**—Use the policy ID to get the policy context either by:


    -   Making a GET request on the [Insurance Policy Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_get_policy.htm) Connect API, or
    -   Using the [Get Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_get_insurance_policy.htm) invocable action.
2.  **Generate Price-adjusted Context**—Use the context ID and make a PATCH request on the [Insurance Product Ratings](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_product_rating.htm) Connect API.

    The price-adjusted context record contains the premium impact of the proposed modifications.

3.  **(Optional)Run Qualification Rules**—If customers want to determine the policyholder’s eligibility for a product, run the qualification rules either by:


    -   Making a POST request on the [Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) Connect API, or
    -   Using the [Create Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action.
    Set the `saveQuote` parameter to `false`. It doesn't save the quote and returns an updated context with the eligibility details.

4.  **Endorse Policy**—Use the retrieved context to endorse a policy either by:


    -   Making a POST request on the [Endorse Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_endorse_policy.htm) Connect API, or
    -   Using the [Endorse Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_endorse_insurance_policy.htm) invocable action.
    You can change the context fields, such as the policy name or policy number, directly during the API call. You can also provide a name for the transaction record that's created along with the endorsement. This transaction record captures the financial details or the audit information related to the MTA.

    A new endorsed policy version is created.


**Expected Results:**

-   A new policy version record is created in Salesforce, which includes the endorsed changes.
-   A new policy version is created with an updated effective-from date. The effective-to date of the existing policy version is adjusted to an end date just before the new version begins, ensuring continuous but non-overlapping coverage.
-   The new policy version has the updated premium information, including the new standard premium and the prorated term premium, accurately calculated and stored.
-   A transaction record is created and linked to the endorsement activity.

