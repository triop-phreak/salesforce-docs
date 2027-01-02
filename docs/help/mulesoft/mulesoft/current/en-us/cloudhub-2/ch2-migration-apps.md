---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c9b363b9a0ae4c4e46e6daabd2bcacfabde0b58fd29edf637aa3975eec961e1
title: Migrate Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-apps.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c305e3d963a2ff979ecdfecef574a6b0773ba2a707c92c52aab5f7328d9cf4f
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Migrate Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Migrate CloudHub apps after you set up a CloudHub 2.0 private space. Prepare the app, then follow
the procedure for a manually created private space or an upgraded VPC.

- For a manually created private space, follow
  [Migrate Applications to a New Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps-new-space).

- For a private space created by upgrading a VPC, follow
  [Upgrade Applications Using the Migration Tool](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps-tool).

## Considerations and Limitations

Maven Plugin endpoint requirements, domain limitations, traffic sources, and POST request
requirements can affect a migration in progress.

### Managing Migrated Apps via Mule Maven Plugin (MMP)

To manage a migrated application using the Mule Maven Plugin (MMP), copy the public URL configured
in Runtime Manager during the migration. If the endpoints specified in the `publicUrl` field of your
`pom.xml` file don’t match the ones configured in the UI, the ingress configuration is lost.

### CloudHub Application Default Domain

When you deploy a new CloudHub 2.0 application, avoid using the CloudHub default domain because it
can cause traffic outages.

### Mid-Migration Deployment Constraint

A new application that uses a vanity domain must be deployed to CloudHub 1.0 first and then migrated
while a migration is active.

> [!WARNING] You can’t deploy a new application directly to CloudHub 2.0 during an active migration
> and use the same vanity domain.

To deploy a new application with a vanity domain during migration, use this workaround.

1.  Deploy the new application to CloudHub 1.0 first.

2.  Configure the application with the desired vanity domain on CloudHub 1.0.

3.  Migrate the newly deployed application from CloudHub 1.0 to CloudHub 2.0 using the migration
    tool.

4.  This preserves domain continuity and DNS routing.

Deploying directly to CloudHub 2.0 with an existing vanity domain can cause these issues.

- Domain conflicts between the DLB and ingress controller

- Inconsistent traffic routing through the DLB

- DNS propagation issues

### Traffic Source Awareness

For applications with inbound traffic, the Shared Load Balancer (SLB) handles traffic switching if
your ingress configuration includes the default CloudHub application endpoint in the format
`<app_name>.<region>.cloudhub.io`. However, if that default endpoint is missing and you’ve
configured a vanity domain or an `anypointdns.net` endpoint instead, the Dedicated Load Balancer
(DLB) switches the traffic.

Identify your traffic source before [Step 4: Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate).

### POST Request Content-Length

The CloudHub 2.0 ingress controller requires the `content-length` header on POST requests, even when
the value is 0. Clients that omit this header fail during traffic switching.

See [Traffic-Switching Prerequisites](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan#traffic-switching-prerequisites) for the
full precondition checklist before you switch traffic.

## See Also

- [Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure)

- [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)

- [Deploying Apps to Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space)

- [Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)

- [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling)

- [Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2)

- [Integrating with Your Logging System Using Log4j](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system)
