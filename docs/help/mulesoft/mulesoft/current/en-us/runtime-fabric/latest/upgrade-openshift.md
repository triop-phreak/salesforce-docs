---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 67c8e50b546bb11d52060b089c71daa0d101ac118c05099983419a42c3c096dc
title: Upgrading Runtime Fabric on OpenShift
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c9977d9cda746b221ebf9f6888064e9eb9b36c1223e459628ab804ae02ae2b2
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Upgrading Runtime Fabric on OpenShift

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Red Hat OpenShift console allows you to run upgrades automatically (default) or manually. You can
change this setting in the **Subscription** tab in the Runtime Fabric Operator.

Starting with Runtime Fabric agent version 2.4.0, for any new Mule app deployment, you must use a
Mule runtime image built on Aug 8, 2023, or later.

## Before You Upgrade

Before you upgrade Runtime Fabric on Red Hat OpenShift, make sure that:

- Your cluster runs a Kubernetes version that the target Runtime Fabric version supports. For the
  supported Kubernetes versions for each release, see
  [Runtime Fabric Release Notes](https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-release-notes-3.x.x).

  To check the Kubernetes version of your cluster, run this command in your terminal:

  ```copy
  oc version
  ```

  If OperatorHub doesn’t offer a newer Runtime Fabric operator, your cluster’s Kubernetes version
  might be lower than the minimum version that the newer operator supports. Upgrade your OpenShift
  cluster, and then upgrade Runtime Fabric.

- If you use a local registry, you have synchronized the images for the target Runtime Fabric
  version. If an image is missing, the upgrade stalls. See
  [Synchronize Runtime Fabric Core Software Images](https://docs.mulesoft.com/runtime-fabric/latest/configure-local-registry#synch-rtf).

- You don’t edit component versions in the Runtime Fabric agent ConfigMap or in `app-config`
  manually. The operator manages these values and overwrites manual changes.

## Upgrade Runtime Fabric on Red Hat OpenShift

To upgrade Runtime Fabric on Red Hat OpenShift, use the Runtime Fabric operator in the Red Hat
OpenShift console.

1.  In the Red Hat OpenShift console, navigate to **Operators > Installed Operators**.

2.  Select the Runtime Fabric operator.

3.  Click **Upgrade**.

## Upgrade to an Intermediate Runtime Fabric on Red Hat OpenShift

To upgrade to an intermediate Runtime Fabric OpenShift operator, you need to uninstall the previous
version and install the intermediate version:

1.  From the OpenShift console, uninstall the Runtime Fabric operator, without deleting or
    uninstalling Runtime Fabric instances or clusters.

2.  On the OpenShift console find the Runtime Fabric operator in the Operator Hub and install the
    desired version.

This automatically triggers the upgrade of the existing Runtime Fabric instances.

## Verify the Upgrade

To verify the upgrade, run these commands in your terminal:

1.  Check that the operator version is the target version and that its phase is `Succeeded`:

    ```copy
    oc get csv -n <rtf_namespace>
    ```

2.  Check that the Runtime Fabric pods are running and ready:

    ```copy
    oc get pods -n <rtf_namespace>
    ```

## See Also

- [Upgrading Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/upgrade-index)
