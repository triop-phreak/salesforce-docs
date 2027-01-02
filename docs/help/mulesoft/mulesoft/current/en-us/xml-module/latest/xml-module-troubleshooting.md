---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85ab8caacba5f95bfbf7111465e07700d66b39d3b515c495eb578f6f62fdaf7e
title: Troubleshooting XML Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/xml-module/latest/xml-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/xml-module/latest/xml-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34f5da61748f632c2afb3c8deec94eb5c19d96693f4d9c5f394255e13f31541c
description: MuleSoft Documentation Site
products:
  - XML Module
release: "1.4"
latest: true
---
---
product: XML Module
version: 1.4
is-latest-version: true
---

# Troubleshooting XML Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot XML module, become familiar with the information about enabling verbose logging and
interpreting commonly thrown messages.

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with the XML Module is failing,
temporarily enable verbose logging for XML module.

Remember to always disable the enhanced verbosity after troubleshooting because it affects your Mule
application performance.

To enable verbose logging:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` path folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="org.mule.module.xml" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  Click the project name in **Package Explorer** and then click **Run** > **Run As** > **Mule
    Application**.

## Troubleshoot Validation Against Schema Issues

When using the XML module to validate against a schema that has references to other local schema
files, the validation can fail with the error:

```none
The supplied schemas were not valid. schema_reference: Failed to read schema document schemadocumentname.xsd, because file access is not allowed due to restriction set by the accessExternalSchema property
```

In the Studio Console, the error looks like this:

```none
ERROR 2021-03-25 18:42:34,499 [[MuleRuntime].uber.03: [bug-xsd-schema-not-found-support].bug-xsd-schema-not-foundFlow.CPU_INTENSIVE @52ec9ec0] [processor: ; event: 026a10a0-8db3-11eb-80a6-3c22fb270222] org.mule.runtime.core.internal.exception.DefaultSystemExceptionStrategy:
********************************************************************************
Message               : The supplied schemas were not valid. schema_reference: Failed to read schema document 'schemadocumentname.xsd', because 'file' access is not allowed due to restriction set by the accessExternalSchema property.
Element               : bug-xsd-schema-not-foundFlow/processors/2 @ bug-xsd-schema-not-found-support:main.xml:16 (Validate schema)
Element DSL           : <xml-module:validate-schema schemas="ref/despatchAdviceMessages/despatchAdviceMessage.xsd"></xml-module:validate-schema>
Error type            : XML-MODULE:INVALID_SCHEMA
FlowStack             : at bug-xsd-schema-not-foundFlow(bug-xsd-schema-not-foundFlow/processors/2 @ bug-xsd-schema-not-found-support:main.xml:16 (Validate schema))
  (set debug level logging or '-Dmule.verbose.exceptions=true' for everything)
********************************************************************************
```

This error occurs because the access was restricted in the XML module global element configuration
by setting the **Expand entities** field to the default value of **NEVER**. This value prevents XXE
(XML External Entity) and DoS (Denial of Service) attacks.

To resolve this issue, set the **Expand entities** field to **INTERNAL**:

1.  In Studio, open your project and access your Mule app flow.

2.  Navigate to the **Global Element** tab.

3.  Select the **XML Config** configuration and click **Edit**.

4.  In the **Global Element Properties** window, set the **Expand entities** field to **INTERNAL**.

5.  Click **OK**.

![XML module global configuration Expand entities field](/mulesoft/current/en-us/xml-module/latest/_images/xml-validate-schema-4.png)

In the **Configuration XML** editor, the `<expandEntities>` configuration looks like this:

```xml
<xml-module:config name="XML_Config" expandEntities="INTERNAL"/>
```

## Understand Common Throws

Here is a list of common throw messages and how to interpret them:

- XML-MODULE:INVALID\_INPUT\_XML

  The input document is not a valid XML.

- XML-MODULE:INVALID\_SCHEMA

  The supplied schema is invalid.

- XML-MODULE:INVALID\_XPATH\_EXPRESSION

  The supplied XPath expression is invalid.

- XML-MODULE:NULL\_CONTEXT\_PROPERTY

  A context property with a null value was supplied.

- XML-MODULE:SCHEMA\_NOT\_HONOURED

  The input XML document does not honor its schema.

- XML-MODULE:SCHEMA\_NOT\_FOUND

  The schema could not be found.

- XML-MODULE:TRANSFORMATION

  There was an error transforming an XML document.

- XML-MODULE:SCHEMA\_INPUT\_ERROR

The Validate schema operation failed because both the Schema and the Schema Content fields were used
at the same time during the operation’s execution. You can only use one of these fields to validate
schema XSD content.

## See Also

- [XML Module Reference](https://docs.mulesoft.com/xml-module/latest/xml-reference)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
