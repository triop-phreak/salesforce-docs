---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81546309d6b225830279deb19bc640c2825cd42ca7b8c50029ee6ee7d23f7562
title: Configuring Ingress Endpoints for a Mule Application in Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/configure-ingress-endpoints.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0953ae47acf4097c173a5e394c7237a9eb1f41c2725365b2a0f9fb7ea9ab9e05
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
keywords: ingress endpoint, Anypoint Runtime Manager, Anypoint Runtime Fabric, Mule application, host, path
---

# Configuring Ingress Endpoints for a Mule Application in Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Select the host, subdomain, and path in Anypoint Runtime Manager so a client can call the Mule
application at the URL from the applied template. Runtime Manager uses the same fields after you
apply an HTTP route template or an ingress resource template.

## Before You Begin

Apply one template on the cluster before you select an endpoint. The hosts and paths in Runtime
Manager come from that template.

- For a new configuration, apply an HTTP route template. See
  [Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource).

- When the cluster already uses an ingress resource template, apply that template. See
  [Configuring Ingress Resource Template in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration).

## Configure the Endpoint in Runtime Manager

Configure ingress for an application when you deploy it to Anypoint Runtime Fabric with Anypoint
Runtime Manager. Available hosts and paths for an application come from the template that the
Runtime Fabric administrator applied.

You can also use this procedure to deploy a test application to validate your ingress resource
template.

> [!NOTE] The following provides an overview of how to configure ingress for an application. Refer
> to [Deploy a Mule Application to Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/deploy-to-runtime-fabric) for complete deployment
> instructions. If you are using the Mule Maven plugin to deploy applications to Runtime Fabric, the
> deployment settings parameter `publicUrl` in the block `http` can accept a comma-delimited string
> of multiple endpoints. For more information, see
> [deploymentSettings Parameters Reference](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-rtf#deploymentsettings-parameters-reference).

1.  Navigate to Runtime Manager and follow the documentation to deploy an application to Runtime
    Fabric.

2.  Select **Ingress**.

3.  From the **Host** drop-down list, select a host for the application.

4.  If the hostname uses a wildcard, add a subdomain in the **Subdomain** field.

    The **Subdomain** field is only available if the hostname uses a wildcard.

5.  In the **Path** field, add a URL path to the application’s endpoint:

    ![The host and path fields are populated for the endpoint](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-ingress-endpoint.png)

6.  To preview the endpoint, click the generated preview link.

7.  To add additional endpoints, click **\+ Add Endpoint**.

8.  When ready, click **Deploy application**.

Type a Handlebars placeholder such as `{{ .ApplicationName }}` in the host or path when the
deployment uses an HTTP route template. An ingress resource template replaces the literal string
`app-name`. See
[Placeholder Properties for an HTTP route template](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource#http-route-template-placeholders)
and
[Placeholder Properties for an ingress resource template](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration#template-placeholders).

## See Also

- [Configuring Ingress in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress)

- [Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource)

- [Configuring Ingress Resource Template in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration)
