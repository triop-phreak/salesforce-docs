---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 719f52906a0ebcd932dde3d13d7512c198744dd2d7e4269a04c6ce947aeb558f
title: Create Server Groups
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-manager/server-group-create.md
canonical_url: https://docs.mulesoft.com/runtime-manager/server-group-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b67594b797bfcf1aeb7f46f1dd72fc4ad845d72070d3898f2311cb3c963d55ac
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
---
product: Runtime Manager
---

# Create Server Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/hybrid-cloud.svg "Hybrid")Hybrid](deployment-strategies#hybrid-deployments)[ ![logo server active](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/server-cloud.svg "Anypoint Platform PCE")Private Cloud Edition](deployment-strategies#anypoint-platform-private-cloud-edition)

To deploy applications to a server group, you can either add the servers to Runtime Manager first
and then create the server group, or you can create the group and add servers to it later.

To create a server group:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select **Servers** in the left menu.

3.  Click the **Create Group** button.

4.  In the **Create Server Group** page, enter the name for the server group.

    Group names can contain between 3-40 alphanumeric characters (a-z, A-Z, 0-9) and hyphens (-).
    They cannot start or end with a hyphen and cannot contain spaces or other characters.

5.  Select the servers to include in your new server group.

6.  Click the **Create Group** button.

The new server group appears in the **Servers** list. The servers no longer appear in the
**Servers** list. To see the list of servers in the group, click the server group name.

## See Also

- [Add Servers to Runtime Manager](https://docs.mulesoft.com/runtime-manager/servers-create)

- [Add Servers to a Server Group](https://docs.mulesoft.com/runtime-manager/server-group-add)
