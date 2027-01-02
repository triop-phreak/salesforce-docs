---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b23bd9f89e33045700e4152e2472509ecd00dc64a8fa987daf13927d3cf48706
title: Troubleshooting Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/troubleshoot-runtime-fabric.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-runtime-fabric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43219e17a76d294149be57733870dfd529e2172b1cccef2fb9d18bec94828813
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

# Troubleshooting Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Resolve Runtime Fabric issues with these checks. To troubleshoot further, use the
[RTFCTL tool](https://docs.mulesoft.com/runtime-fabric/latest/troubleshoot-rtf-rtfctl).

## Troubleshoot a 403 Forbidden Image Pull

Helm installation fails with `403 Forbidden` when the agent pulls `mulesoft/rtf-daemon`. The Helm
chart uses `mulesoft` when `repositoryNamespace` is absent. Runtime Manager sets the correct
namespace for your control plane in `values.yaml`. An installation that skips this file pulls
`mulesoft/rtf-daemon`, and the registry returns `403 Forbidden` when your control plane uses a
different namespace.

To correct the image pull.

1.  In Runtime Manager, open the Runtime Fabric.

2.  Select **Helm**.

3.  Under **Download and configure the values.yaml file**, download `values.yaml`.

4.  Use the `repositoryNamespace` value from the downloaded file. When the file omits
    `repositoryNamespace`, the chart uses `mulesoft`.

5.  Rerun this command:

    ```copy
    helm install runtime-fabric rtf/rtf-agent --version <VERSION_FROM_UI> -f values.yaml -n <namespace>
    ```
