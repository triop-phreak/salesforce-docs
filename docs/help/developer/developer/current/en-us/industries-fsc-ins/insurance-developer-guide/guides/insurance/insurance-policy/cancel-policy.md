---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e61b3c866f753df567ca482cd50b501cb938be34cb20bcdcb6b9a32a698ce30
title: Cancel Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/cancel-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/cancel-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d9b90a38465459c56fd5bee4926009d6ff444889c5d2c3ff2f4efa13063497e
products:
  - Insurance
---

# Cancel Policy

The policy cancellation process addresses the termination of an insurance policy before its scheduled expiration date. Common reasons for canceling a policy include not paying the premiums or a direct cancellation request from the policyholder.

Make sure you have these details.

-   Policy ID of the active insurance policy to be canceled.
-   Effective date of cancellation. This date determines when ‌coverage ceases and is a required input for the policy cancellation API.

This diagram outlines a sequence of operations involved in canceling a policy.

![A flow diagram representing the cancel policy user journey.](https://developer.salesforce.com/media/insurance-developer-guide/cancel_policy.png)

1.  Use the policy ID to cancel the policy either by:


    -   Making a POST request on the [Cancel Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_cancel_policy.htm) Connect API, or
    -   Using the [Cancel Insurance Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_cancel_insurance_policy.htm) invocable action.
    You can specify a name for the transaction record that’s created as part of the cancellation process. The transaction record is used for tracking financial implications, such as refunds.

    This process returns the details of the policy versions that are canceled, which include the current version and any future-dated versions. Details of any applicable refunds, such as premium refunds and tax refunds, calculated by the system based on the cancellation date and policy terms are also returned by the API.


**Expected Results:**

-   The specified policy is marked as `Cancelled` in Salesforce.
-   The policy's effective-to-date field is updated to the day immediately preceding the effective date of cancellation that's specified during the API call.
-   Any future-dated policy versions associated with the canceled policy are also automatically canceled.
-   Information regarding applicable premium and tax refunds are shown in the API response, which can then be used for downstream financial processing.
-   A transaction record is created and linked to the cancellation event.

