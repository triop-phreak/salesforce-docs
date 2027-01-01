---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d2146e20f71feb27652c6d75b0901441914275f346e6d4a239237d4908db0b
title: Configure a Linked Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_a_linked_object_181098.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_a_linked_object_181098.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87e0405179c19c15d78a3383945efd54235602d9eb732ae2e21e7cb91fb6d2f1
description: You must configure a linked object if State Transition Rules depend on field values in a related object, such as Account or Contact, rather than the base object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Linked Object

You must configure a linked object if State Transition Rules depend on field values in a related object, such as Account or Contact, rather than the base object.

A linked object specifies:

- The field in the base object that has values used for matching. This is often a lookup field.
- The type of the related object.
- The field in the related object that has values used for matching. This is often the field to which the lookup field refers.

The base object and related object fields often have a lookup relationship, but not always. For example, to link the Application\_\_c and ProviderEducation\_\_c objects, you can use the PrimaryContactId\_\_c field in the Application\_\_c object and the ContactId\_\_c in the ProviderEducation\_\_c object. Neither field looks up the other, but the Ids in these fields can be matched.

In the Report Card State Model, two rules depend on whether the Contact that represents the student is active.

To configure a Contact linked object in the Report Card State Model:

1. In the Report Card State Model V1 page, click the **Rules Administration** tab.
2. Click **Add Linked Object**.
3. From the **Field API** drop-down list, select **ContactId\_\_c**. This is the base object's lookup field.
4. From the **Linked Object** drop-down list, select **Contact**.
5. From the **Linked Field API** drop-down list, select **Id**. This is the related object's looked-up field.

After you configure a linked object, you must reference it properly in the Conditions field of your rule. See [Multiple Conditions vs. Multiple Rules](https://help.salesforce.com/s/articleView?id=ind.os_multiple_conditions_vsmultiple_rules_181144.htm&release=264.0.0&type=5 "A state transition often depends on multiple conditions. Whether you put conditions in the same rule or different rules depends on whether different conditions must result in different actions.").