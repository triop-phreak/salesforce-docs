---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56dcb66f40c700e66147bbecccf056585b38e648380d219da824eefead6315e3
title: Migrate Applications to a New Private Space
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-apps-new-space.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps-new-space
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cac006cf95aaa5e33e5209511ab6befa1f8e244da7f36a4ce2513ace419e3a8e
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Migrate Applications to a New Private Space

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Deploy apps to a manually created private space by publishing to Anypoint Exchange, configuring
runtime and replica settings, recreating properties, configuring endpoints, and updating CI/CD
pipelines.

## Step 1: Publish to Exchange

Publish your application to [Workflow: Publish Assets](https://docs.mulesoft.com/exchange/workflow-sharing-assets) so it’s
available for deployment.

## Step 2: Deploy to the Private Space

Deploy your application to your CloudHub 2.0 private space. For detailed deployment instructions,
see [Deploying Apps to Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space).

Configure the following settings.

- App name: The name is unique within the private space.

  > [!NOTE] In CloudHub 2.0, names are unique per private space. CloudHub 2.0 adds a six-character
  > unique ID to the application name in the public endpoint URL.

- App file: Upload the app JAR or import from Anypoint Exchange.

- Deployment target: Select the new manually created private space.

- Runtime version: Select a currently supported LTS or Edge runtime.

- Replica size and count: Configure replicas equivalent to CloudHub worker sizing.

  See [CloudHub 2.0 Replicas](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas) for vCore options.

## Step 3: Configure Horizontal Autoscaling (Optional)

CloudHub 2.0 supports horizontal autoscaling natively. If your application needs to scale based on
demand.

- Set the minimum and maximum replica counts.

- Define scaling metrics (CPU or memory thresholds).

See
[Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling).

## Step 4: Configure Application Properties

Recreate your application properties in CloudHub 2.0 and stay within the property limits.

> [!IMPORTANT] If you’re deploying to a manually created private space, application properties
> aren’t carried over at all — there’s no copy tool for this path. Reconfigure them manually in
> CloudHub 2.0. (If you’re using the application migration tool on an upgraded VPC instead, see
> [Upgrade Applications Using the Migration Tool](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps-tool) for how that tool copies
> properties.)

- Recreate all application properties (plain and secure/encrypted).

- Secure properties use the same encryption key mechanism — migrate the encryption keys.

- Configure environment-specific properties per environment (Dev, UAT, Prod).

- CloudHub 2.0 limits properties to 300 per application, with a maximum of 1,024 characters per key
  or value. CloudHub 2.0 ignores any value assigned to a reserved property. Properties defined in
  the `pom.xml` `properties` element replace (don’t merge with) properties already configured in
  Runtime Manager, and CloudHub 2.0 doesn’t support `-D` command-line overrides for application
  properties. See [Changing App Behavior with Properties](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props).

## Step 5: Configure Endpoints

If you’re using a dedicated load balancer (DLB) in CloudHub,
[configure endpoints](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths) by using path and path-rewrite settings in the
application deployment.

## Step 6: Update CI/CD Pipelines

Update your CI/CD scripts to deploy to CloudHub 2.0 with the Mule Maven Plugin.

```bash
mvn clean deploy -DmuleDeploy
```

`mvn clean deploy -DmuleDeploy` is a single command: it publishes the artifact to Anypoint Exchange
and deploys it to CloudHub 2.0 in the same step, using the target specified in your
`cloudhub2Deployment` configuration.

To redeploy an existing Exchange asset without rebuilding.

```bash
mvn mule:deploy
```

Example CI/CD script.

```bash
#!/bin/bash
# CloudHub 2.0 deployment script
# Requires: Maven, configured pom.xml with cloudhub2Deployment

export ANYPOINT_ENV="Production"
export ANYPOINT_TARGET="my-private-space"

# Step 1: Publish to Exchange and deploy to CloudHub 2.0
mvn clean deploy -DmuleDeploy \
  -Denvironment="${ANYPOINT_ENV}" \
  -DtargetName="${ANYPOINT_TARGET}" \
  -Duser="${ANYPOINT_USERNAME}" \
  -Dpass="${ANYPOINT_PASSWORD}" \
  -DappName="my-application"
```

For authentication alternatives (Connected Apps, Maven server credentials, auth tokens), see
[Authentication Methods](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2#authentication-methods).

## See Also

- [Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure)

- [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)

- [Deploying Apps to Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space)

- [Deploying Apps to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy)

- [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling)

- [Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2)

- [Integrating with Your Logging System Using Log4j](https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system)
