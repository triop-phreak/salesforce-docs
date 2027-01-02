---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78fc8719f702afe89819a449a053868a7a75a026f749f58f3ebad05fce1fdf3d
title: DevOps Data Kit Deployment and Rollback Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/devops-data-kits-undeploy-uninstall.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/devops-data-kits-undeploy-uninstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3693e5d6cccbb25a490c625fcee27d861bdf763797f383deba203295f0da3ace
products:
  - Data 360
---
# DevOps Data Kit Deployment and Rollback Considerations

DevOps data kits don't support undeploy or uninstall operations because these operations risk data loss and schema mismatches. If a deployment causes problems, use a roll-forward strategy by releasing an updated data kit with the required changes.

**note:** Undeploy is available for standard data kits, but not for DevOps data kits. Standard data kits aren't recommended for DevOps workflows.

## Data Kit Undeployment Limitations

Undeploying a DevOps data kit can compromise org integrity in several ways.

- **Shared components across data kits:** DevOps data kits can share components with other DevOps data kits. Multiple data kits from different sandboxes can upsert the same target entity in production. The platform can't safely remove one data kit's contribution without potentially overwriting or removing changes made by other data kits.
- **Full-payload update operations:** Data kit create and update operations use full-payload `POST` requests, not incremental `PATCH` requests. A data kit can't remove only its contribution to a shared component without affecting the entire components.
- **Metadata removal without runtime rollback:** An undeploy removes entire component definitions and metadata, but it doesn't reverse runtime effects that have already occurred.
  - Ingested Data Lake Object (DLO) and Data Model Object (DMO) data can remain in storage after the metadata is removed, which causes metadata-to-data mismatches.
  - Identity Resolution rulesets, calculated insights, and segment activations that have already run can't be reversed.
  - Redeploying components later can fail with schema mismatch errors when older objects still contain data.
- **Dependency integrity:** Removing a component can break downstream components that reference it. Dependency checks can block deletion, and resolving the dependency chain manually is complex and error-prone.
- **Source control doesn't roll back deployments:** Redeploying an earlier version from source control doesn't revert a deployment. DevOps data kits use upsert operations, so components added by a problematic release remain in the target org.

## Rollback vs. Roll-Forward

|                       | Rollback                                                                    | Roll-Forward (Recommended)                                               |
| --------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Approach**          | Revert to a previous working state.                                         | Correct issues through a newly deployed release.                         |
| **Data and metadata** | Leaves metadata and data out of sync, or deletes data.                      | Keeps metadata and data consistent.                                      |
| **Dependencies**      | Requires manual cleanup of dependent components and risks cascading breaks. | Targets only the affected component or configuration.                    |
| **Tooling**           | Requires manual deletion and recreation of components.                      | Uses standard release pipelines to deploy the updated component version. |

## Deployment Issue Management

If a deployment introduces a defect in your production org:

1. **Contain the issue immediately.** Deactivate publishing schedules and segment activations in Data 360 to stop downstream processing while you investigate.
2. **Roll forward with a targeted fix.** Create, test, and ship a bug fix as a net-new release package. Don't attempt a rollback.
3. **Prevent issues before promotion.** Test all data kits in integration and user acceptance testing (UAT) sandboxes. Run pre-validation and dependency validation tools. Always promote Full updates instead of Delta updates to prevent missing-dependency failures.
4. **Plan destructive changes manually.** If a component must be removed, identify and address all downstream dependencies first. Execute manual delete or patch operations only with an approved destructive-change plan before starting UAT.

### See Also

- [Use CLI to Deploy Changes from a Sandbox to Data 360](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-deploy_data_kit_using_cli.htm)
- [Use the Connect REST API to Deploy Data 360 Data Kits](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-deploy-data-kits-using-connect-api.htm)
- _Salesforce Help_: [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm)
- _Salesforce Help_: [Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm)
- _Salesforce Help_: [Create and Publish a Standard Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm)
