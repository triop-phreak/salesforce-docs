---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2f01b370ec4da583b42f9e73b905df6a4e89891e503f8dc3b8ea09cc4458380
title: View Unused Components in a Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/unused-package-components.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/unused-package-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01511aee7cb3f19053fd8451c96021e40d5b8843e87b80bc15cca9889fa8f4c3
products:
  - AppExchange
---

# View Unused Components in a Managed Package

View components no longer being used in the current version of a package.

| Availability                                                                             |
| ---------------------------------------------------------------------------------------- |
| Available in: Salesforce Classic                                                         |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

Any component shown here that’s part of a managed package is safe to delete unless you’ve used it in custom integrations. After you've deleted an unused component, it appears in this list for 15 days. During that time, you can either undelete it to restore the component and all data stored in it, or delete the component permanently. When you undelete a custom field, some properties on the field will be lost or changed. After 15 days, the field and its data are permanently deleted.

**note:** Before deleting a custom field, you can keep a record of its data. From Setup, enter `Data Export` in the Quick Find box, then select **Data Export**.

The following component information is displayed (in alphabetical order):

| Attribute     | Description                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Action        | Can be one of two options:**Undelete** or **Delete**                                                                                 |
| Name          | Displays the name of the component.                                                                                                  |
| Parent Object | Displays the name of the parent object a component is associated with. For example, a custom object is the parent of a custom field. |
| Type          | Displays the type of the component.                                                                                                  |
