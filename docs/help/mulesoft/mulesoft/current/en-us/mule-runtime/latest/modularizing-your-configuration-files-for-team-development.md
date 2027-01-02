---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3855332325e9172737c671f064a8b91aac237eea4aceaec1b62c1fa7e46394d5
title: Modularize Configuration Files
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/modularizing-your-configuration-files-for-team-development.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/modularizing-your-configuration-files-for-team-development
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bf3484226ed427e428bd335879c4a3491b63c549f52a863b4f2bce241294a446
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
keywords: anypoint studio, team, shared projects
---

# Modularize Configuration Files

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Though it might seem convenient to keep your Mule configurations in one file, a very large XML file
quickly becomes unmanageable. This is why MuleSoft recommends that you split monolithic
configurations into several files, and leverage Mule’s capacity to load multiple configuration files
at application start-up time. Splitting configurations into multiple files encourages reuse across
teams.

Mule offers two options for loading multiple configuration files:

- Side-by-side: Provide a list of independent configuration files to load.

- Imported: Have one configuration file import several others, which in turn, can import other
  files.

In practice, it’s common to use both approaches simultaneously.

Because configuration files are loaded in the same context, you must use unique names for the
configuration elements. Mule will not load an application if its configuration files have name
conflicts.

Here are some suggested ways to determine where to split configuration elements into separate files
and which elements to keep together:

- Business domains usually form a natural border that you can use to separate configuration
  elements.

- Keep together elements that have been changed for similar reasons. This reduces the risk of
  impacting unrelated aspects of your application.

- Technical elements, such as administrative components, security, and external system
  configurations determine good separation lines.

- Separate a side-by-side connector configuration to facilitate functional testing. (This suggestion
  does not apply to environment-specific connector configurations, which use properties files.)

- Consider reuse across teams and projects when you separate configuration elements.

> [!NOTE] By default, Mule treats all XML configuration files as configurations when an application
> is packaged and loaded in the side-by-side fashion.

## Imported configuration files

Mule has a special `import` configuration component for importing configuration files into each
other. This component takes a `file` parameter, which contains the reference to the desired
configuration file.

The following example shows a main configuration file that imports three other configuration
elements: `global-configurations.xml`, `admin-config.xml`, and `audit-flows.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xmlns="http://www.mulesoft.org/schema/mule/core"
      xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd">

    <import file="global-configurations.xml"/>
    <import file="admin-config.xml"/>
    <import file="audit-flows.xml"/>

</mule>
```

> [!NOTE] The import mechanism requires that the XML files are in the classpath.

## See also

- [Develop Mule Applications](https://docs.mulesoft.com/mule-runtime/latest/mule-app-dev)
