---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5394a5a1056e40f7a8a7590fc29037e4a5aaf5ee7a38698eeb9f7869e97ffee4
title: Implement Quote Creation Functionality for Insurance Representatives
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/quote-creation-for-internal-agents.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-creation-for-internal-agents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5e618dfeb98bdc28a3af22866282b236300ac66176cc052d278bd9383cf343b
products:
  - Insurance
---

# Implement Quote Creation Functionality for Insurance Representatives

This user journey applies when a policyholder contacts an insurance company and an insurance representative guides them through identifying coverage needs, configuring and pricing a quote, and sharing it for review.

**Assumption**

It’s assumed that a valid quote ID is available to update the existing quote.

The insurance representative collects the policyholder's requirements and adds any other additional rules during the API call to create a quote.

1.  **Create Quote**—Create a quote either by:


    -   Making a POST request on the [Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_quote.htm) Connect API, or
    -   Using the [Create Insurance Quote](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_quote.htm) invocable action.
    This request returns a quote ID in the response.

2.  **(Optional)Invoke Underwriting Review**—To invoke an underwriting review after the initial quote is created, make a POST request on the [Insurance Invoke Underwriting Rule](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_underwriting_rules_invoke.htm) Connect API with the necessary inputs.

3.  Use the quote ID that’s generated during the quote creation process for further processing, such as policy issuance.


