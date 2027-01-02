---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5003704c9767b16b7023e55aa27620ca9e285b327eef7226e7a25ce1b6e12d61
title: "Step 2: Import the WSDL Files Into Your Development Platform"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-import-wsdls.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-import-wsdls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68e1ff05edfca3e0e6e816afbfefc19fdd513a7d8efb192048cb86dba1deafec
products:
  - Salesforce Platform
---

# Step 2: Import the WSDL Files Into Your Development Platform

Once you have the WSDL files, import them into your development platform so that your development environment can generate the necessary objects for use in building client Web service applications. This section provides sample instructions for WSC. For instructions about other development platforms, see your platform’s product documentation.

**note:** The process for importing WSDL files is identical for the metadata and enterprise WSDL files.

## Instructions for Java Environments (WSC)

Java environments access the API through Java objects that serve as proxies for their server-side counterparts. Before using the API, you must first generate these objects from your organization's WSDL file.

Each SOAP client has its own tool for this process. For WSC, use the `wsdlc` utility.

**note:** Before you run `wsdlc`, you must have the WSC JAR file installed on your system and referenced in your classpath. You can download the latest force-wsc JAR file and its dependencies (dependencies are listed on the page when you select a version) from [mvnrepository.com/artifact/com.force.api/force-wsc/](http://mvnrepository.com/artifact/com.force.api/force-wsc/).

The basic syntax for `wsdlc` is:



```nolang
java -classpath PATH_TO_WSC;PATH_TO_WSC_DEPENDENCIES com.sforce.ws.tools.wsdlc PATH_TO_WSDL/WSDL_FILENAME PATH_TO_OUTPUT_JAR/OUTPUT_JAR_FILENAME
```

## Examples

On Windows:



```nolang
java –classpath force-wsc-30.0.0.jar;ST4-4.0.7.jar;antlr-runtime-3.5.jar com.sforce.ws.tools.wsdlc metadata.wsdl metadata.jar
```

On Mac OS X and Unix, use a colon instead of a semicolon in between items in the classpath:



```nolang
java –classpath force-wsc-30.0.0.jar:ST4-4.0.7.jar:antlr-runtime-3.5.jar com.sforce.ws.tools.wsdlc metadata.wsdl metadata.jar
```

`wsdlc` generates a JAR file and Java source code and bytecode files for use in creating client applications. Repeat this process for the enterprise WSDL to create an enterprise.JAR file.
