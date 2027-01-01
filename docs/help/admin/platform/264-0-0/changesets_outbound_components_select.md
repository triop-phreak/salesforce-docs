---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b42b9e44abc6ed700e946726d05bd5c49277c3087db20de113a8d515818138
title: Select Components for an Outbound Change Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_outbound_components_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_components_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b249805d2d4fb7a801d2f6948044effa38dac414d669e6e8bd940101e7c1461d
description: You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.
products:
  - Salesforce Platform
release: "264"
---
# Select Components for an Outbound Change Set

You typically use an outbound change set for customizations created and tested in a sandbox and that are then sent to a production org.

To select the components in an outbound change set:

1. From Setup, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**.
2. In the Change Sets list, click the name of a change set, or create a new one.
3. Click **Add** to add components.
4. Choose the type of component and the components you want to add, and then click **Add to Change Set**.
5. Click **Add Profiles** to add profile settings to the change set. You can't add profile settings to a change set in Professional Edition.
6. Optionally, click **View/Add Dependencies** to add dependent components. Dependent components rely on the existence of other components. Unless you’re certain that the dependent components exist in every org this change set will be deployed to, add dependent components to the change set.

#### See Also

- [Create an Outbound Change Set](https://help.salesforce.com/s/articleView?id=platform.t_changesets_outbound.htm&release=264.0.0&type=5 "An outbound change set is a change you send from the Salesforce org you are logged into to another org.")
- [View and Add Dependent Components to a Change Set](https://help.salesforce.com/s/articleView?id=platform.changesets_outbound_dependencies.htm&release=264.0.0&type=5 "A dependency is a relationship where one or more components must exist for another component to exist. Add dependent components to a change set, unless the dependent components exist in every org where this change set is deployed.")
- [Components Available in Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_components.htm&release=264.0.0&type=5 "The components available for a change set vary by experience and edition. Also, some components have dependencies on corresponding features.")