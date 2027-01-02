---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bde9f0dc6bed5d65ede801eb86b94ee49d214ef98e969cf3b33a8a3fd04d1612
title: Sending Application-to-Application Requests in the Same Cluster
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/app-to-app-requests.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/app-to-app-requests
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6994674831bff960db2af416721be31a0275e9d44d42ad0c0eba8e6599cbbae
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

# Sending Application-to-Application Requests in the Same Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In an Anypoint Runtime Fabric cluster, every application replica exposes an endpoint inside the
cluster. When you enable inbound traffic, that endpoint is exposed externally. Refer to
[Configuring Ingress for Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration) for additional information
about servicing external requests.

To send a request from one application to another application inside the cluster, use the
application name and environment ID.

Every application has a DNS record in the cluster internal domain. For example, the DNS record for
the application `hello-world` in the `2abc2ce6-cce6-463b-afaa-a1979e3xxxxx` environment is:

```none
hello-world.2abc2ce6-cce6-463b-afaa-a1979e3xxxxx.svc.cluster.local
```

Because application replicas first search DNS records in the same domain before searching the parent
domain, you need only the application name and environment ID to send a request to another
application in the same cluster. If both applications are in the same namespace, you need only the
application name:

```none
http://hello-world:8081/api
```

If required, replace `http` with `https`.

The following example sends a request from one application to an application in another namespace.
In this example, `1abc2ce6-cce6-463b-afaa-a1979e3xxxxx` is another envionment in the same Runtime
Fabric cluster, so this environment ID is appended to the application name:

```none
http://hello-world.1abc2ce6-cce6-463b-afaa-a1979e3xxxxx:8081/api
```

> [!NOTE] If your Environment ID (namespace) starts with a number (0-9), you can’t use the short
> hostname format previously shown (for example, `[http://my-app.569c…​](http://my-app.569c…​);`).
> This results in a URI parsing error because hostnames starting with numbers don’t comply with RFC
> 2396 standards.
>
> In these cases, you must use the Fully Qualified Domain Name (FQDN) format instead:
>
> ```none
> http://my-app.569c2ce6-cce6-463b-afaa-a1979e3xxxxx.svc.cluster.local:8081/api
> ```
