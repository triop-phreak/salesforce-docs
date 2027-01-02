---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b084600fc0f231b0ad9dfe2a65ec59fc523fdeb9e4c30bb971ce23efebadc7e
title: Installing OData V4 Tooling
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/install-odatav4-tooling.md
canonical_url: https://docs.mulesoft.com/apikit/latest/install-odatav4-tooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e867113cf8109619c76c997b8cd4666a00b01be42be95e369fcc28c3bcdcf425
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
---
product: APIkit
version: 4.x
is-latest-version: true
---

# Installing OData V4 Tooling

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Install the APIkit for OData v4 Studio plugin to author CSDL metadata, scaffold OData v4 services,
and align tooling with your Mule runtime. Register the update site in Anypoint Studio, install the
OData extension, and restart to activate it.

1.  Select **Help** > **Install New Software** and then click **Add**.

    ![Window for installing new software with the \*Add\* button highlighted](/mulesoft/current/en-us/apikit/latest/_images/add-update-site.png)

2.  In **Name**, type `APIkit for ODATA v4 Update Site`.

3.  In **Location**, type the URL of the site:
    `https://repository.mulesoft.org/nexus/repository/studio-releases-orbit/org/mule/tooling/apikit-for-odata4/`.

4.  Click **Add**.

    ![Window for adding a repository highlighting the \*Add\* button, with the name and location fields](/mulesoft/current/en-us/apikit/latest/_images/add-repository-odatav4.png)

5.  Select **Anypoint ODATA Plugin** and then click **Next**.

    ![Window highlighting the Anypoint OData plugin field with the Next button](/mulesoft/current/en-us/apikit/latest/_images/select-odatav4-extension.png)

6.  Accept the terms and conditions of the product and click **Finish**.

7.  Restart Studio to complete the installation.

## See Also

- [Building, Implementing, and Testing an OData V4 API](https://docs.mulesoft.com/apikit/latest/creating-an-odatav4-api-with-apikit)
