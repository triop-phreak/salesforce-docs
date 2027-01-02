---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a7e6f25c68a9a7d64c6b04b581c9f1844e1a21914d7e85bf11af3bfc77ea142
title: Upgrading Runtime Fabric Using Helm
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.7/upgrade-helm.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.7/upgrade-helm
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a5b284a9621cba7bd9a0f37ae884b7b38f304fe07ef93a1828dd7e26842db933
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
---
product: Runtime Fabric
version: 2.7
---

# Upgrading Runtime Fabric Using Helm

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use Helm to upgrade Anypoint Runtime Fabric on an Amazon Elastic Kubernetes Service (Amazon
EKS), Amazon Elastic Kubernetes Service Anywhere (Amazon EKS-A), Azure Kubernetes Service (AKS), or
Google Kubernetes Engine (GKE) installation that you manage.

Helm upgrades are not available for existing installations that used the `rtfctl` command line tool.

When you upgrade Runtime Fabric using Helm, Runtime Manager provides the Helm command you need to
run the upgrade.

> [!IMPORTANT] The upgrade command supplied by Runtime Manager uses the same parameters and values
> you added to the Helm command when you installed Runtime Fabric. If you changed any values after
> install, such as proxy values, and want to keep those values after the upgrade, you need to add
> them to the upgrade command before you run the upgrade.

To upgrade Runtime Fabric Using Helm:

1.  In Runtime Manager, navigate to your Runtime Fabric by selecting it on the Runtime Fabrics tab.

2.  Click **Upgrade…**.

3.  Run the command supplied by Runtime Manager to generate a `values.yml` file based on your
    existing installation.

4.  Follow the prompts to generate and download the `values.yml` file.

5.  In `values.yml` file, add any optional parameters needed.

    Refer to the [`values.yml` Reference](https://docs.mulesoft.com/runtime-fabric/2.7/install-helm#values-yml-reference) in the installation
    documentation for a list of optional and required parameters.

6.  Update your Helm repo to ensure you have the latest Runtime Fabric agent chart:

    ```copy
    helm repo update
    ```

7.  To complete the upgrade, run the following command:

    ```copy
    helm upgrade --install runtime-fabric rtf/rtf-agent --version <VERSION_FROM_UI> -f values.yaml -n <namespace>
    ```
