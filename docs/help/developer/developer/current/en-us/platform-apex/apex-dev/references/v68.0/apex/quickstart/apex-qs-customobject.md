---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8eb565c90c54c495c025f022ba35a638bcb0787b6852482faba15b910676940
title: Create a Custom Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/quickstart/apex-qs-customobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-customobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36bf1aade1280cd2096af43184430fbd728bcebc9daa18245e08562031bcb702
products:
  - Salesforce Platform
---

# Create a Custom Object

In this step, you create a custom object called Book with one custom field called Price.

Prerequisites:

A Salesforce account in a sandbox Professional, Enterprise, Performance, or Unlimited Edition org, or an account in a Developer org.

For more information about creating a sandbox org, see “Sandbox Types and Templates” in Salesforce Help. To sign up for a free Developer org, see the [Developer Edition Environment Sign Up Page](http://developer.force.com/join).

1.  Log in to your sandbox or Developer org.

2.  From your management settings for custom objects, if you’re using Salesforce Classic, click **New Custom Object**, or if you’re using Lightning Experience, select **Create** | **Custom Object**.

3.  Enter `Book` for the label.

4.  Enter `Books` for the plural label.

5.  Click **Save**.

    Ta dah! You’ve now created your first custom object. Now let’s create a custom field.

6.  In the **Custom Fields & Relationships** section of the Book detail page, click **New**.

7.  Select Number for the data type and click **Next**.

8.  Enter `Price` for the field label.

9.  Enter 16 in the length text box.

10. Enter 2 in the decimal places text box, and click **Next**.

11. Click **Next** to accept the default values for field-level security.

12. Click **Save**.

You've created a custom object called Book, and added a custom field to that custom object. Custom objects already have some standard fields, like Name and CreatedBy, and allow you to add other fields that are more specific to your implementation. For this tutorial, the Price field is part of our Book object, and the Apex class you’ll write in the next step accesses it.

**See Also**

- [_Salesforce Help_: Find Object Management Settings](https://help.salesforce.com/HTViewHelpDoc?id=extend_click_find_objectmgmt_parent.htm)
