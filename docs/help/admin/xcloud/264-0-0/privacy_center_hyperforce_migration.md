---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4215c95332d6dac724f0eb710b62ef3f0c17ce38cbb73b7bfac63caccdcf0008
title: Migrate Privacy Center from Heroku to Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_center_hyperforce_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_hyperforce_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8cee6935506e3eadbc00bd9aba40aa832effe27042e6bffa8a5d6e1359a9e2b
description: To prepare for the retirement of the legacy Heroku-based store, transition your data governance to the secure Hyperforce architecture. Recreate your policies and migrate your records to Privacy Center 2.0 or Archive to take advantage of faster performance, advanced filtering, and seamless sandbox testing.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Migrate Privacy Center from Heroku to Hyperforce

To prepare for the retirement of the legacy Heroku-based store, transition your data governance to the secure Hyperforce architecture. Recreate your policies and migrate your records to Privacy Center 2.0 or Archive to take advantage of faster performance, advanced filtering, and seamless sandbox testing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d4457e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4457e65 ">To create and manage Privacy Center policies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4457e65 ">Modify All Data AND Manage Privacy Policies</td>

        </tr>
      </tbody>
    </table>

## Why Migrate?

Salesforce is retiring the legacy version of Privacy Center that uses Heroku for the backend retention store. This initiative modernizes your data governance architecture with a platform that offers instant provisioning, advanced policy logic, and seamless sandbox testing.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)

Important The legacy SKU (Heroku - Data Bridge) reached end of sale in October 2024 and reached end of renewal in October 2025.

## Choose Your Migration Path

Your migration path depends on your primary business use case.

- **Privacy Center 2.0**: Choose this path if your needs are compliance-driven, such as Consent Management, Right to Be Forgotten (RTBF), and Data Subject Access Requests (DSARs).
- **Archive**: Choose this path if your needs are primarily data retention-driven to manage storage and prevent overages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note If you don't need legacy retention data in the new store, you can begin with Archive or Privacy Center 2.0 without migrating Heroku data. Export a copy first if your business requires a backup.

Review the Privacy Center Migration Planning slides for strategic decision support.

## Migration Checklist

Complete these phases in order to ensure data integrity and maintain proper versioning.

**Phase 1: Preparation and Environment**

- **Request Org Permissions**: Contact your Account Team to have the Privacy Center Migration or Archive Migration org permission enabled.
- **Environment Note**: You must perform data export and movement in a production environment because the Heroku Connect interface and Hyperforce retention store are tied to your production org.

**Phase 2: Recreate and Assess**

- **Recreate Policies**: Manually recreate your legacy Heroku policies as Data Management or RTBF policies on the new architecture. Testing in a sandbox before moving to production is recommended.
- **Assess Legacy Data**: Use Heroku Dataclips or the Heroku CLI to review records currently stored in the cache schema to determine what must be moved.

**Phase 3: Data Migration**

- **Privacy Center 2.0**: Use the Cervello migration app to move data from Heroku into temporary Salesforce custom objects, then run your recreated policy to move that data into the Hyperforce retention store. See the Privacy Center Migration Planner for app setup and steps.
- **Archive**: Export retained data from the legacy Heroku store (for example, by using CSV export as described in the Privacy Center Migration Planner), then import it into Archive using your own S3 bucket or by uploading CSV files from your local machine.
- **Assistance**: For complex implementations, you can engage Salesforce Services or our premier Privacy Center partner, Cervello.

**Phase 4: Cleanup and Finalization**

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)

Important You must remove Heroku components before completing the SKU swap to prevent triggering the Heroku Delinquency Workflow and incurring monthly list-price billing.

- **Remove Heroku Components**: Delete your Heroku Private Space and Privacy Center app.
- **Uninstall Managed Package**: After migration is verified, uninstall the legacy Salesforce Privacy Center managed package to remove old configuration settings.

## Constraints and Considerations

- **Avoid Mixed Data**: Migrate all legacy data before retaining new data to avoid overwriting records; our versioning logic prioritizes the most recent record.
- **Regional Support**: Certain regions, such as Brazil, Indonesia, Middle East, and South Korea, are currently unsupported for Hyperforce data retention.
- **Government Cloud**: Data retention isn’t currently available in Government Cloud for either Heroku or Hyperforce.

#### See Also

- [Considerations for Privacy Center Data Retention](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_retention_considerations.htm&type=5&language=en_US)
- [Privacy Center Migration Planner](https://www.salesforce.com/content/dam/web/en_us/www/documents/platform/Privacy-Center-Migration-Planner.pdf)