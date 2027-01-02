---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5bce1dd25df3a4446b3f24e32154dd673b961c893b758041b92cdae7bdc76a88
title: Exporting an API Instance on API Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/export-api-latest-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/export-api-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b61f227f61831d20d6b7b24a7197b19e57003f477ec8ff1dd9bd14f664ce9b80
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Exporting an API Instance on API Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After creating an API instance, you can export it. This exports the API instance endpoint
configuration and Exchange asset relationship. You can then import it into another environment in
the same business group to create a new API instance.

The export file is created as follows:

- File format: ZIP

- File name format: `{API name}-{version}-{API instance ID}`

- File size: 100 MB or smaller

> [!NOTE] The following information is not exported with the API instance:
>
> - The client provider configuration, which is extracted from the target environment when the API
>   instance is imported.
>
> - Information stored in the asset such as contracts, policies, and API specifications. To share
>   this, you can promote the API instance in an API group.

To export an API instance:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API you want to export.

3.  Click **Actions** and select **Export API**.

    Your API instance is now successfully exported.

## See Also

- [Add an API Instance](https://docs.mulesoft.com/api-manager/latest/api-instance-landing-page)

- [Promote API Instances in API Groups](https://docs.mulesoft.com/api-manager/latest/api-groups-promote-api-instance)
