---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ebf176f9115922c3905540111376966b1dc63874d959f67a9f8104df74c939f
title: Installing OData V2 Tooling
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/install-odatav2-tooling.md
canonical_url: https://docs.mulesoft.com/apikit/latest/install-odatav2-tooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: adea5c3447c071282b915e8926095ea581113fe91ef4a16098196af5773329e6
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

# Installing OData V2 Tooling

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Install the APIkit for OData v2 Studio plugin so you can generate OData APIs from RAML types, edit
metadata, and scaffold flows. Add the update site in Anypoint Studio, select the OData extension,
and restart when the installer finishes.

1.  Select **Help** > **Install New Software** > **Add**.

    ![Window for installing new software with the \*Add\* button highlighted](/mulesoft/current/en-us/apikit/latest/_images/add-update-site.png)

2.  In **Name**, type `APIkit for ODATA v2 Update Site`.

3.  In **Location**, type the URL of the site:
    `https://repository.mulesoft.org/nexus/repository/studio-releases-orbit/org/mule/tooling/apikit-for-odata/`.

4.  Select **Add**.

    ![Window for adding a repository with the \*Add\* button, with the name the location fields highlighted](/mulesoft/current/en-us/apikit/latest/_images/add-repository-odata.png)

5.  Select **Anypoint ODATA Plugin** and **Next**.

    ![Window highlighting the Anypoint OData plugin field and the Next button](/mulesoft/current/en-us/apikit/latest/_images/select-odata-extension.png)

6.  Accept the terms and conditions of the product and select **Finish**.

7.  Restart Studio to complete the installation.

## See Also

- [Building, Implementing, and Testing an OData V2 API](https://docs.mulesoft.com/apikit/latest/creating-an-odatav2-api-with-apikit)
