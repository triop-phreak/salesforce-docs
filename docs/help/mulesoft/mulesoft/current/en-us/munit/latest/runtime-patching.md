---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 551eed38bc8f74194f354a76e3b1939e20f8760973b3b47e1b5bf7116b170031
title: Patch the Embedded Mule Runtime Engine Version in MUnit
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/latest/runtime-patching.md
canonical_url: https://docs.mulesoft.com/munit/latest/runtime-patching
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8670d65df4b2bc56e0e3d8cfd3b8f63deca7c79de4e00fd340e261e6121cbaf0
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.7"
latest: true
---
---
product: MUnit
version: 3.7
is-latest-version: true
---

# Patch the Embedded Mule Runtime Engine Version in MUnit

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](/mulesoft/current/en-us/_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](/mulesoft/current/en-us/_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

Patch the embedded Mule runtime engine version that MUnit uses to run tests, overriding the default
version defined in your `mule-artifact.json` file. You can configure the patched version from Maven
or Anypoint Studio.

## Patch MUnit Using Maven

By default, MUnit runs against the Mule version corresponding to the `minMuleVersion` defined in the
`mule-artifact.json` file. You can override this version by setting the `munit.runtimeVersion`
parameter in the `munit-maven-plugin` artifact configuration:

```xml
<plugin>
    <groupId>com.mulesoft.munit.tools</groupId>
    <artifactId>munit-maven-plugin</artifactId>
    <version>${munit.version}</version>
    <executions>
        <execution>
            <id>test</id>
            <phase>test</phase>
            <goals>
                <goal>test</goal>
            </goals>
        </execution>
    </executions>
    <configuration>
      <munit.runtimeVersion>4.3.0-20200727</munit.runtimeVersion> (1)
    </configuration>
</plugin>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Be sure to replace the placeholder version in this example with your version, as provided by MuleSoft.</td></tr></tbody></table>

To set the version from the command line, use `-Dmunit.runtimeVersion=` (MUnit 3.7.2 and later).

The `-DruntimeVersion` property is deprecated.

## Patch MUnit Using Studio

By default, MUnit runs in Anypoint Studio with the Mule runtime engine version of the project
server. You can override this version by specifying the patched Mule version in the MUnit run
configuration menu:

1.  In the menu bar, select **Run** and **Run Configurations**.

2.  Under **MUnit**, select your MUnit test file.

3.  In the **Mule Runtime Version** field under **Advanced Settings**, type the Mule patched version
    to use.

    ![Patched Mule runtime version used for the test.](/mulesoft/current/en-us/munit/latest/_images/runtime-patching-studio.png)

If you already set the `munit.runtimeVersion` parameter in the POM file of your project, click
**Load configuration from POM file** to automatically load this version into the **Mule Runtime
Version** field.

## See Also

- [Mule Runtime Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-esb)

- [MUnit Maven Plugin](https://docs.mulesoft.com/munit/latest/munit-maven-plugin)
