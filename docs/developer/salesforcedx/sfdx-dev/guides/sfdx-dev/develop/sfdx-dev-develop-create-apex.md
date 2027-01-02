---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59e38e0777b26e81fe8ccffffd71ecf9664c5086fe94e8500706e6486d7cab00
title: Create an Apex Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-create-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-create-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0cdf9481a2a716a10bb989f93f2d05f5ad40926e426a1d7092bbbf60aee9782
products:
  - Salesforce Platform
---

# Create an Apex Class

You can use Salesforce CLI to create Apex classes in your local Salesforce DX project. The generated class files live in a `classes` directory in a package directory of your project.

1.  Open a terminal (macOS and Linux) or command prompt Windows and change to your Salesforce DX project directory.

2.  Create the classes directory in the location you want to generate the Apex class. For example, if you want to generate it in the default package directory, create the `force-app/main/default/classes` directory if it doesn’t exist.

3.  Create the Apex class; specify the class name with the `--name` flag and the `classes` directory with the `--output-dir` flag.

    ```nolang
    sf apex generate class --name myClass --output-dir force-app/main/default/classes
    ```

The command generates two files:

- `myClass.cls-meta.xml`—metadata file
- `myClass.cls`—Apex source file

By default, the command creates an empty Apex class. However, you can select different templates, depending on what you’re creating, by specifying the `--template` flag.

| Template                   | Description                                                                                                          | More Information in Apex Developer Guide                                                                                                             |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| DefaultApexClass (default) | Standard Apex class.                                                                                                 | [Classes](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_understanding.htm)                                   |
| ApexException              | Use Apex built-in exceptions or create custom exceptions. All exceptions have common methods.                        | [Exception Class and Built-in Exceptions](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_exception_methods.htm) |
| ApexUnitTest               | Use the `@isTest` annotation to define classes and methods that only contain code used for testing your application. | [isTest Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm)                     |
| InboundEmailService        | Use email services to process the contents, headers, and attachments of inbound email.                               | [Apex Email Service](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_email_inbound_what_is.htm)                |

This example selects the `ApexException` template.

```nolang
sf apex generate class --name myException --template ApexException --output-dir force-app/main/default/classes
```

Use the `project deploy start` command to deploy the new Apex class to your org.

```nolang
sf project deploy start --metadata ApexClass:myClass
```

**See Also**

- [_Apex Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
- [_VS Code Command_: SFDX: Create Apex Class](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/apex-overview.html)
