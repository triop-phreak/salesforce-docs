---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5476f49aad61cccdb0c20593610f349c6a3ad2defba76ac65fb516d2e126f964
title: Identity Resolution for Tax and Revenue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/aps-tr-identity-resolution.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-identity-resolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91aa0ac125184cdc424713cdfb4023416f34d7c5a08b3ed58458275dca486aab
products:
  - Public Sector
---

# Identity Resolution for Tax and Revenue

Create an Identity Resolution ruleset that links agency-ingested taxpayer records to CRM-synced records by using a Tax Identification Number match. This allows the taxpayer portal to show each taxpayer's own data when they log in.

Before configuring Identity Resolution, complete both phases of data ingestion:

-   Salesforce object mappings for Account and IdentityDocument, deployed with the Tax and Revenue Management Data Kit or manual CRM data streams
-   Agency-side Account and PartyIdentification records, plus tax agency data in the Tax and Revenue DMOs

See [Ingest Tax Data into Data 360](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/aps-tr-ingest-tax-data.md).

Salesforce and Data 360 are independent systems. Identity Resolution (IR) links the two by finding records that represent the same real-world taxpayer: the CRM-synced records created at portal registration and the tax agency records ingested from your systems. IR then merges them into a single Unified Account profile.

The IR rule for Tax and Revenue uses an exact match on `PartyIdentification.IdentificationNumber` with a filter for SSN (Social Security Number) identification type. When a match is found, IR creates link records connecting the Unified profile to each source record. A user can’t have more than one tax account linked with their account or identity resolutin fails.

When a taxpayer logs in to the portal, the Connect API resolves their identity by using this path:

-   AccountId fom logged in portal user
-   → mapped Account (CRM-synced)
-   → AccountIdentityLink → UnifiedRecordId
-   → all source party IDs linked to that Unified profile
-   → TaxAccount WHERE AccountId matches → TaxFilingTaxAccount → TaxFiling → children

**important:** IR isn't real-time. It runs on a schedule (several times per day). Immediately after a taxpayer registers, the portal correctly shows “no data found”.

This is expected behavior, not an error. To test the full data-visible path in a test org, either wait for a scheduled IR run or trigger one manually.

## Create the Identity Resolution Ruleset

Create an identity resolution ruleset scoped to the Account DMO with a custom match rule on PartyIdentification.IdentificationNumber. You can create one ruleset per data space.

1.  In the Data 360 app, click **Identity Resolutions**, and then click **New**.

2.  Select **Create New Ruleset**, and then click **Next**.

3.  Select your Tax and Revenue Data Space.

4.  Set Primary data model object to **Account**.

    Account, not Contact or Individual, is the primary DMO for Tax and Revenue Identity Resolution. At runtime, this resolves through AccountIdentityLink, not IndividualIdentityLink.

5.  Optionally enter a ruleset ID, and then click **Next**.

6.  Enter a ruleset Name, and then click **Save**.

7.  On the ruleset page, go to the Match Rules section and click **Edit**.

8.  Click **Next**.

9.  Click **Add Match Rule**, select **Custom Rule**, and then click **Next**.

10. Configure the match criteria.


    1.  Set data model object to **PartyIdentification**.

    2.  Set Field to **IdentificationNumber**.

    3.  Set Match Method to **Exact**.

    4.  Click **Configure** under Advanced Settings.

    5.  Set Party Identification Type to the correct type for your agency.

    6.  Click **Back to Basic Settings** and confirm that Advanced Settings shows Applied.

11. Click **Next** and save the match rule settings.


## Run the Identity Resolution Ruleset

Manually trigger an IR run in a test org to verify that agency records and CRM records merge into a single Unified Account profile.

In production, identity resolution runs automatically on a schedule several times per day. In test orgs, trigger it manually after loading test data to verify the full end-to-end path: taxpayer registers → CRM connector syncs → IR links records → portal shows taxpayer's data.

1.  In the Data 360 app, click **Identity Resolutions**.

2.  Select your Tax and Revenue ruleset.

3.  Open the dropdown, and click **Run Ruleset**.

4.  After the run completes, verify that link records exist connecting the CRM-sourced `Account` and the agency-sourced `Account` to the same `UnifiedRecordId`.


