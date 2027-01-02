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

    ![Window for installing new software with the \*Add\* button highlighted](_images/add-update-site.png)

2.  In **Name**, type `APIkit for ODATA v4 Update Site`.

3.  In **Location**, type the URL of the site:
    `https://repository.mulesoft.org/nexus/repository/studio-releases-orbit/org/mule/tooling/apikit-for-odata4/`.

4.  Click **Add**.

    ![Window for adding a repository highlighting the \*Add\* button, with the name and location fields](_images/add-repository-odatav4.png)

5.  Select **Anypoint ODATA Plugin** and then click **Next**.

    ![Window highlighting the Anypoint OData plugin field with the Next button](_images/select-odatav4-extension.png)

6.  Accept the terms and conditions of the product and click **Finish**.

7.  Restart Studio to complete the installation.

## See Also

- [Building, Implementing, and Testing an OData V4 API](creating-an-odatav4-api-with-apikit)
