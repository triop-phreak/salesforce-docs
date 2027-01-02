---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 239171aa357edd1ca9856416b104ab146e3ffa2ec79fee75b143beadcb03c3f4
title: Data Governance Policies for Tax Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/aps-tr-data-governance-policies.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-data-governance-policies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4919c07f47351fb78bee45b5f6016558dd0087536c7bcb9aadb854e47d58c2f4
products:
  - Public Sector
---

# Data Governance Policies for Tax Data

Create DENY and MASK data governance policies to block or redact sensitive internal fields from taxpayer portal queries.

Before creating field-level policies, complete the portal access configuration:

-   DMO tagging with ExternalData.Visibility.Portal
-   Data access policy for Authenticated external user

See [Configure Taxpayer Portal Access to Tax Data](https://help.salesforce.com/s/articleView?id=ind.aps_tr_configure_portal_data_access.htm) in Salesforce Help.

This access grants authenticated external users read access to all tagged DMOs. Field-level governance policies refine that access by blocking or masking specific fields that contain agency-internal data, such as fraud risk scores, audit flags, or caseworker notes that shouldn’t be visible to taxpayers.

Two policy types are available:

-   DENY: This field is blocked from taxpayer portal queries.
-   MASK: The field value is partially redacted—for example, an SSN may be returned as XXX-XX-6789. Use MASK when a partial value is still useful to the taxpayer but the full value must not be exposed.

Both policy types are scoped to the Authenticated external user authorization level, so they only affect portal user queries. Internal admin queries aren't affected.

## Create a Field-Level DENY Policy

Block a sensitive field from appearing in taxpayer portal query results.

For general reference on data governance policy configuration, see [Create an Object or Field-Level Access Policy in Data 360](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_create_ols_fls_policy.htm&type=5).

1.  In the Data 360 app, go to Data Governance, select **Policies**, and click **New**.

2.  Select **Data Access**, and then click **Next**.

3.  Enter a descriptive policy name, for example, `Deny Fraud Score for External Users`.

4.  For Authorization Level, select **Authenticated External User**, and then click **Next**.

5.  Set Resource to **Field** and Action to **Deny Access**.

6.  Configure when the action should take place.

7.  On the Users tab, set Take Action on to **All Users**.

8.  Click **Save & Activate**.

9.  Repeat for each field you want to deny.


## Create a Field-Level MASK Policy

Redact a sensitive field in taxpayer portal query results while preserving a partial value.

1.  In the Data 360 app, go to Data Governance, select **Policies**, and click **New**.

2.  Select **Data Access**, and then click **Next**.

3.  Enter a descriptive policy name, for example, `Mask SSN for External Users`.

4.  For Authorization Level, select **Authenticated External User**, and then click **Next**.

5.  Set Resource to **Field** and Action to **Mask**.

6.  Select the masking format and the DMO field to mask.

7.  On the Users tab, set Take Action on to **All Users**.

8.  Click **Save & Activate**.


Test your policies by querying a governed field as a portal user. For MASK, verify that the response contains a partially redacted value. For DENY, confirm the SME-approved behavior before documenting the expected result.

