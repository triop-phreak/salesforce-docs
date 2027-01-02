---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9f6e40d6e651b1fb656aef333a6712cdbdd32e42c8c582924cd422a5bc3b49b3
title: Export Resources
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/how-to-export-resources.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/how-to-export-resources
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ed84d9d5e76b3e74fdb38daeaf711a65158492cac1de76044f2b137b88dff917
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# Export Resources

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule Applications, Mule Domains and Mule Policies contain a set of resources which may be properties
files, DataWeave transformation files, Java classes, etc. By default, all of these files are
internal to the artifact in which they are defined, and as a result, they are inaccessible from
other artifacts. For instance, if a resource defined at the domain level is not explicitly exported,
then it cannot be accessed from within any of the applications that belong to that shared domain.
Another example is classes from an application that are meant to be used by the Java module. If
those classes are not exported, then the Java module will not be able to access them.

## How to Export Java Classes

To export Java classes, you have the export the complete package that contains them by using the
`exportedPackages` field of the `mule-artifact.json` file of your artifact. Individual classes
cannot be exported.

Use `.api.` when naming public packages and `.internal.` when naming your non-public packages to
make them easier to identify.

```json
{
  "name": "MyApp",
  "minMuleVersion": "4.0.0",
  "classLoaderModelLoaderDescriptor": {
    "id": "mule",
    "attributes": {
      "exportedPackages": ["org.mule.myapp.api.customer", "org.mule.myapp.api.account"]
    }
  }
}
```

Any internal dependencies in your Java classes are automatically exported with this configuration.

### Considerations

- Export the minimum number of packages required for your application to work

  This reduces the likelihood of conflicts with other artifacts, such as modules or connectors, that
  you might be using within your application.

- Configure shared libraries if any component in your Mule app needs to access the exported packages

  Due to the classloading isolation mechanism implemented in Mule, connectors and modules cannot
  access application dependencies unless these dependencies are configured as shared libraries.

## How to Export Resource Files

To export resources, use the `exportedResources` field of the `mule-artifact.json` file for your
artifact.

```json
{
    "name": "MyApp",
    "minMuleVersion": "4.0.0",
    "classLoaderModelLoaderDescriptor": {
        "id": "mule",
        "attributes": {
            "exportedResources": [
                "/org/mule/myapp/customer-to-user.dwl",
                "/org/mule/myapp/beans.xml"
            ]
        }
    }
  }
}
```

> [!IMPORTANT] This same mechanism applies to every artifact, including custom extensions developed
> with the Mule SDK.

## See Also

- [Shared Libraries](https://docs.mulesoft.com/mule-runtime/4.3/about-classloading-isolation#shared-libraries)

- [Configure Shared Libraries](https://docs.mulesoft.com/mule-runtime/4.3/mmp-concept#configure-shared-libraries)
