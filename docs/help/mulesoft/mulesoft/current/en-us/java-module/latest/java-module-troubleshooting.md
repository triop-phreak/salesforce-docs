---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: abb34a126d67cfffb4fe6d5ffde72e7d41b4d800da1154a48c05ee89560fb21b
title: Troubleshooting Java Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/java-module/latest/java-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/java-module/latest/java-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26dacf6df3f1c9ee949b06bc89ef2bfe847dfd93e2fb60cb62418fe84fca459f
description: MuleSoft Documentation Site
products:
  - Java Module
release: "2.0"
latest: true
---
---
product: Java Module
version: 2.0
is-latest-version: true
---

# Troubleshooting Java Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Java module, become familiar with the information about enabling verbose logging and
interpreting commonly thrown messages.

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with the Java module is failing,
temporarily enable verbose logging for the module.

Remember to always disable the enhanced verbosity after troubleshooting, because it affects your
Mule application performance.

To enable verbose logging in the configuration file:

1.  In Anypoint Studio, navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` path folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="org.mule.extensions.java" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  In Anypoint Studio, click the project name in **Package Explorer** and then click **Run** >
    **Run As** > **Mule Application**. .

## Understand Common Throws

Here is a list of common throw messages and how to interpret them:

- JAVA:ARGUMENTS\_MISMATCH

Any of the arguments is either of the wrong type or missing, or there were too many arguments
provided.

- JAVA:CLASS\_NOT\_FOUND

A definition could not be found for the class with the specified name.

- JAVA:INVOCATION

An error occurred during the invocation of a method or constructor.

- JAVA:NO\_SUCH\_METHOD

The specified method cannot be found.

- JAVA:WRONG\_INSTANCE\_CLASS

The class of the given instance does not match with the expected class.

- JAVA:NO\_SUCH\_CONSTRUCTOR

The class doesn’t have a matching constructor, or it is not visible.

- JAVA:NOT\_INSTANTIABLE\_TYPE

The supplied class is either abstract or interface.

## See Also

- [Java Module Reference](https://docs.mulesoft.com/java-module/latest/java-reference)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
