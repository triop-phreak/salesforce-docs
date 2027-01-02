---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4788acb3dbbee0806764ff098ee00c03eceb2efabaac6107dc10732ff7795c8b
title: EnblProgramTaskSubCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enblprogramtasksubcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtasksubcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df3f9bbfba78e551892f17a29c3d8d8b97acd9ac7e1c3b4c8bf1b32d7592b51
products:
  - Salesforce Platform
---
# EnblProgramTaskSubCategory

Represents a custom exercise type that an Enablement admin adds to an Enablement program in Program Builder. A custom exercise type also requires a corresponding EnblProgramTaskDefinition record for Program Builder and corresponding LearningItem and LearningItemType records for when users take the exercise in the Guidance Center.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.

  **important:** Custom exercises aren’t compatible with Partner Enablement programs.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can’t include spaces
- can’t end with an underscore
- can’t contain 2 consecutive underscores

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### Icon

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The icon to use for the custom exercise type in Program Builder.

Use the format `iconType:iconName`, where the values correspond to icon categories and names from the [Salesforce Lightning Design System](https://www.lightningdesignsystem.com/icons/).

- `iconType` is the type of icon, such as `standard` or `doctype`.
- `iconName` is the icon name, such as `flow` or `slide`.

For example, to use the Standard type Flow icon, this value is `standard:flow`. For details, see [Implement Custom Exercise Types for Enablement Programs](https://developer.salesforce.com/docs/sales/enablement/guide/enablement-custom-exercises-intro.html) in the *Sales Programs and Partner Tracks with Enablement Developer Guide*.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Reserved for future use. Don’t edit this field.

### LearningItemTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the learning item type record that represents this custom exercise type in the Guidance Center when users take a program.

This field is a relationship field.
- **Relationship name:** LearningItemType
- **Relationship type:** relationship
- **Refers to:** [LearningItemType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemtype.html)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for this EnblProgramTaskSubCategory value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

