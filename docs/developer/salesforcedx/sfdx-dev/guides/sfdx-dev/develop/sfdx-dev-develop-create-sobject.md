---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0198a31a77ecd24970c8136e4749897599ec141feb5dd77136cdf44c4a5cfbb6
title: Create a Custom Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-create-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31b45a07f552f3d8d576199b612dd699432c3522fa3b2408d71c2e298a128388
products:
  - Salesforce Platform
---

# Create a Custom Object

You can use Salesforce CLI to generate the metadata files for new custom objects in your local Salesforce DX project.

1.  Open a terminal (macOS and Linux) or command prompt Windows and change to your Salesforce DX project directory.

2.  Run the interactive `schema generate sobject` command. You must specify a label for your new custom object with the `--label` flag. The command uses this label to provide intelligent suggestions for other object properties, such as its API name and plural label.

    ```nolang
    sf schema generate sobject --label "New Object"
    ```

    Answer all the questions about your new object, such as the location of the generated files in your Salesforce DX project and whether to enable various object properties.

After you create your custom object:

- Create a custom field on your new object with the interactive `schema generate field` command, which generates the necessary metadata files in your project. You can also use the command to create a custom field on a standard object, such as Account.
- Create a custom tab for your new object with the `schema generate tab` command.

Then deploy your new custom object to your org.

```nolang
sf project deploy start --metadata CustomObject:NewObject__c --target-org myscratch
```

The first time you deploy your new custom object to a source-tracking org, the org creates additional properties and sets new defaults on it. For this reason, we recommend that you immediately retrieve the custom object so your local source files are updated with this new information.

**See Also**

- [_Salesforce Help_: Fields Required for Creating Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate.htm&type=5)
- [_Salesforce Help_: Custom Field Types](https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&type=5)
- [_Salesforce Help_: Custom Field Attributes](https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&type=5)
