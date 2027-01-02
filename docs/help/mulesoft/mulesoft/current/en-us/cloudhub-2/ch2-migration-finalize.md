---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40a544d1e2ce59a45d64f0f394a6a0ceaae3b1e790f06470baf4a5668560131b
title: Finalize and Decommission
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-finalize.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c75936087970aa8b6a6f88356e094b19c0302a12eb6283c07c287eafb2f20899
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Finalize and Decommission

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After completing validation and confirming that all traffic routes through CloudHub 2.0,
decommission your CloudHub 1.0 resources and release entitlements. Follow the applicable VPC upgrade
or manually created private space path, and complete decommissioning within six months after the
upgrade to avoid interruptions when creating or editing VPCs, private spaces, or network
connections.

## Observation Period

Before decommissioning, retain your CloudHub 1.0 environment for one to two weeks to monitor it and
retain it as a reference.

- Monitor CloudHub 2.0 apps for any remaining issues.

- Confirm that no unexpected traffic is still reaching CloudHub 1.0 apps.

- Verify that all integrations, alerts, and monitoring are functioning on CloudHub 2.0.

- Confirm that all stakeholders have validated their apps.

## Decommission Steps

Complete these decommissioning steps in order. You can roll back to CloudHub 1.0 until you complete
Step 2: Stop the DLB and Verify Traffic. Don’t dissociate environments, delete network connections,
or delete the VPC before completing Step 2.

1.  [Stop CloudHub 1.0 Applications](#step-1-stop-cloudhub-10-applications)

2.  [Stop the DLB and Verify Traffic](#step-2-stop-the-dlb-and-verify-traffic)

3.  [Delete the DLB](#step-3-delete-the-dlb)

4.  [Dissociate Environments](#step-4-dissociate-environments)

5.  [Delete Network Connections](#step-5-delete-network-connections)

6.  [Complete Decommissioning](#step-6-complete-decommissioning)

The following steps apply to both migration paths (VPC upgrade and new private space). The
difference is in Step 6, which depends on which path you used. If you created a new private space
manually, skip the "Mark Upgrade Complete" step and proceed with manual VPC deletion instead.

### Step 1: Stop CloudHub 1.0 Applications

Stop all CloudHub 1.0 applications that have been successfully migrated to CloudHub 2.0.

- After traffic fully redirects to CloudHub 2.0,
  [stop your CloudHub application](https://docs.mulesoft.com/anypoint-cli/latest/cloudhub-apps#runtime-mgr-cloudhub-application-stop)
  within 30 days.

- Stopping a CloudHub application starts the 30-day period for deleting it. Delete the application
  within 30 days after it stops.

- Complete or delete all CloudHub applications in a given upgraded VPC to release entitlements.

### Step 2: Stop the DLB and Verify Traffic

Stop the DLB to confirm that CloudHub 2.0 can serve production traffic without the CloudHub 1.0 load
balancer.

1.  Stop the DLB. See [stop a DLB](https://docs.mulesoft.com/anypoint-cli/latest/cloudhub-dlb#cloudhub-load-balancer-stop)
    for instructions.

2.  Verify that traffic is still flowing correctly to CloudHub 2.0 applications.

> [!NOTE] If traffic fails after you stop the DLB, restart the DLB to point `anypointdns.net` back
> to CloudHub. Don’t continue to the next step until traffic is stable. After you delete the DLB,
> you can’t roll back to CloudHub.

### Step 3: Delete the DLB

After CloudHub 2.0 traffic remains stable with the DLB stopped, delete the DLB to remove the
CloudHub 1.0 load-balancing resource.

Delete the DLB. See
[Delete a DLB](https://docs.mulesoft.com/anypoint-cli/latest/cloudhub-dlb#cloudhub-load-balancer-delete) for instructions.

> [!WARNING] Export any logs, archives, and application properties you still need before you
> continue. Deleting an application is irreversible, and the application name can’t be reused.

### Step 4: Dissociate Environments

Remove all environments from the CloudHub VPC. See
[Remove environments from a VPC](https://docs.mulesoft.com/anypoint-cli/latest/cloudhub-vpc#cloudhub-vpc-environments-remove)
for instructions.

### Step 5: Delete Network Connections

Delete all VPN and transit gateway connections associated with the CloudHub VPC.

### Step 6: Complete Decommissioning

How you complete decommissioning depends on which migration path you used.

#### VPC Upgrade Path

If you upgraded an existing CloudHub VPC to a private space, go to the **Upgrade** tab and click
**Mark Upgrade Complete**.

> [!WARNING] Marking the upgrade as complete is irreversible. This action deletes the original VPC,
> stopped DLBs, and all CloudHub 1.0 applications marked as upgraded. All traffic then flows through
> the CloudHub 2.0 private space.

After you mark the upgrade complete, CloudHub 2.0 replaces the CloudHub resources, which become
immutable. Make any required changes on CloudHub 2.0.

#### New Private Space Path

If you migrated to a newly created private space, manually delete the CloudHub VPCs to release
entitlements.

Before you delete any VPCs.

- Confirm that all items on the decommission checklist are complete.

- Delete all DLBs associated with the VPC.

- Verify that no environments are still associated with the VPC.

> [!WARNING] Deleting a VPC is irreversible.

If your company has multiple VPCs.

1.  Delete non-production VPCs first.

2.  Verify each deletion completes successfully before proceeding to the next.

3.  Check entitlement usage after each deletion.

4.  Delete production VPCs last.

> [!NOTE] Deleting the upgraded VPC after all applications and their associated DLBs are removed
> doesn’t affect your CloudHub 2.0 private spaces or CloudHub 2.0 applications.

#### Troubleshooting VPC Deletion

If you encounter issues deleting a VPC after migration.

- Confirm that the migration is marked complete in Runtime Manager.

- Verify that no environments are still associated with the VPC.

- See
  [Can’t Delete a CloudHub 1.0 VPC After Upgrading It to a CloudHub 2.0 Private Space in Runtime Manager](https://help.salesforce.com/s/articleView?language=en_US&id=005115579&type=1).

## Review Entitlements

After you complete the VPC upgrade and migrate any existing transit gateway and VPN connections,
your old and new infrastructure count separately against your usage. If your company uses all
purchased quota, your usage can exceed the allowed quota until you move all your applications to
CloudHub 2.0 and decommission your old VPC.

Work with your account representative to plan for additional entitlements. Decommission your
CloudHub infrastructure (VPCs and associated DLBs) within six months after the upgrade to avoid
interruptions when creating or editing VPCs, private spaces, or network connections.

## Update CI/CD Pipelines

After decommissioning CloudHub 1.0, update your CI/CD pipelines to target CloudHub 2.0 exclusively.

1.  Update deployment targets to use CloudHub 2.0 endpoints instead of CloudHub 1.0.

2.  Use the new private space names and IDs in deployment configurations.

3.  Update API endpoints for Runtime Manager API changes.

4.  Adjust deployment parameters for CloudHub 2.0 configuration requirements.

    `mvn clean deploy -DmuleDeploy` is a single command: it publishes the artifact to Anypoint
    Exchange and deploys it to CloudHub 2.0 in the same step. The pom `groupId` must equal your
    organization or business group ID, and the version can’t have a `-SNAPSHOT` suffix, or the
    deploy fails with "No application with the provided GAV could be retrieved from Exchange." To
    redeploy an existing Exchange asset without rebuilding, use `mvn mule:deploy` instead.

    For more information, see
    [Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2).

## See Also

- [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)

- [Troubleshoot Migration Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot)

- [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade)

- [Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2)

[Complete the Cutover](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-cutover)
