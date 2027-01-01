---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dbdcc261ad37f19900b30bff3fda41b068bad1904734e0bec5b2021050b4218
title: Territory Management Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_management_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ed6f7540caf366a2e80226a4f4672369a9c121e7c196ee0091c5615f436c34e
description: Territory Management relies on automated batch jobs to handle large-scale data processing. The batch jobs align accounts to specific territories, either through explicit mappings loaded from external systems, or based on geographical representations such as zip/postal codes or bricks.
products:
  - Life Sciences
release: "264"
---
# Territory Management Batch Jobs

Territory Management relies on automated batch jobs to handle large-scale data processing. The batch jobs align accounts to specific territories, either through explicit mappings loaded from external systems, or based on geographical representations such as zip/postal codes or bricks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

After you run the Account to Territory, Zip to Territory, and Brick to Territory jobs, the Affiliation Alignment job runs automatically if Affiliation Rules exist in the org. The job looks at the rule criteria Account Type, Affiliation role, and Specialty, and then aligns accounts based on provider affiliations that meet the criteria for one or more specified territories.

To ensure data integrity, Life Sciences for Customer Engagement considers an account a valid healthcare provider only when:

- The account has at least one associated healthcare provider marked as the primary provider. In the Healthcare Provider object, the IsPrimaryProvider field = true. To learn more about healthcare provider records, see [Set Up Healthcare Providers](https://help.salesforce.com/s/articleView?id=ind.lsc_provider_setup.htm&release=264.0.0&type=5 "Set up records for healthcare providers such as the practitioners (people) who take care of patients and the facilities (organizations) where patients are cared for. Practitioners include doctors, nurses, physical therapists, and other clinical staff. Facilities include hospitals, clinics, labs, and other organizations.").
- The account is active, ensuring it’s currently valid and eligible for use within the system. In the Account object, the IsActive field = true.

## Align Account to Territory

The Align Accounts to Territory batch job processes and synchronizes large volumes of manual account-to-territory assignments, which are created by users directly through Salesforce's standard territory management tools, or loaded from external systems. It carries out two primary functions:

- It automatically generates or updates corresponding Provider Account Territory Info records and sharing permissions to match manual territory assignments when accounts are linked manually.
- It generates territory-based sharing records and removes orphaned territory assignments and sharing records for inactive accounts or removed manual assignments. Also, a Provider Account Territory Info record without a corresponding Object Territory Association record is inactivated and unshared from the territory. This automates cleanup and avoids separate manual maintenance of accurate sales representative access.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important A user can view an account on the Life Sciences Cloud mobile app (iPad) only when a Provider Account Territory Info record aligns that account to the user's territory. How you create the Provider Account Territory Info record depends on how you add the account.

- When you share or manually assign an account to a territory, such as from the desktop site, run the Align Account to Territory job to create the Provider Account Territory Info record and the related sharing. The mobile app doesn't show the account until the job runs.
- When you create an account through Search Before Create (by using the SbcCreateAccount component), the Object Territory Association and Provider Account Territory Info records are created directly. The account is visible on the mobile app without running the job.

The Align Account to Territory job successfully aligns an account when these conditions are met:

- The account is active (IsActive = true).
- The account has at least one HealthcareProvider with IsPrimaryProvider = true.
- The account has an Object Territory Association record with AssociationCause = Territory2Manual for the territory that you're aligning the account to.

## Align Zip to Territory

This batch job automates account assignment to territories by using predefined Postal/Zip code mappings. A Postal/Zip code defines a postal region, primarily used in the United States. The job processes account and address information to link providers to territories by applying configured geographic assignment rules. It automatically creates and updates the necessary records, providing sales reps with proper access.

**Use when:** Territory assignment rules are based on PostalCode (GeoCodeType = ZipToTerritory).

The Align Zip to Territory job successfully aligns an account when these conditions are met:

- The account is active (IsActive = true).
- The account has at least one HealthcareProvider with IsPrimaryProvider = true.
- The account has ContactPointAddress records with PostalCode values populated and IsTerrAssignmentExcluded ≠ true.
- The PostalCode exactly matches the configured Territory Alignment Rules (TerrGeoAssignmentRule with GeoCodeType = ZipToTerritory).

If the job completes successfully but processes zero accounts, verify that your territory alignment rules use GeoCodeType = ZipToTerritory. If your rules use BrickToTerritory, GeoGroup1, or GeoGroup2, use the Align Brick to Territory job instead.

## Align Brick to Territory

The Align Brick to Territory batch job establishes territory-to-account alignments by using preconfigured brick mappings. A brick is a distinct geographical segment, predominantly used in Europe. The job systematically analyzes account and address data. Then, it applies established geographic assignment rules to integrate providers into sales territories. This process leads to the automatic creation and updating of essential records, guaranteeing sales reps appropriate access without manual effort.

**Use when:** Territory assignment rules are based on Geo Group codes (GeoCodeType = BrickToTerritory, GeoGroup1, or GeoGroup2).

The Align Brick to Territory job successfully aligns an account when these conditions are met:

- The account is active (IsActive = true).
- The account has at least one HealthcareProvider with IsPrimaryProvider = true.
- The account has ContactPointAddress records with GeoGroup1Code, GeoGroup2Code, or BrickName populated (depending on your rule configuration) and IsTerrAssignmentExcluded ≠ true.
- The geo code field value (for example, GeoGroup1Code = Florida or FL) exactly matches the configured Territory Alignment Rules (TerrGeoAssignmentRule with GeoCodeType = GeoGroup1, GeoGroup2, or BrickToTerritory).

If the job completes successfully but processes zero accounts, verify that your territory alignment rules use GeoCodeType = BrickToTerritory, GeoGroup1, or GeoGroup2. If your rules use ZipToTerritory, use the Align Zip to Territory job instead.

- **[Run Territory Management Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs_run.htm&release=264.0.0&type=5)**  
    Automate the processing of large record volumes by running the Align Account to Territory, Align Zip to Territory, and Align Brick to Territory batch Apex jobs from the Admin Console. You can track their status and terminate them from setup as needed.