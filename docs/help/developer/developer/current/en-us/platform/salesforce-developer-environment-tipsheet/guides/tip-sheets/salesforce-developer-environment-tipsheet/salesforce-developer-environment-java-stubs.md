---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 796800292b0bbeac3f12d1d4ca8f41de50bea60f270133c3c127fa956cbd1d2e
title: Generating Java Stub Files (WSDL-Based APIs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-java-stubs.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-java-stubs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2395bd784f4fcfb5c73de4313c4b3af79188d7d417daae2a879e87b49d750f31
products:
  - Salesforce Platform
---

# Generating Java Stub Files (WSDL-Based APIs)

To use WSDL-based Salesforce APIs with Java, you need to generate .jar stub files that you can use in your Java projects.

You’ll need the WSC .jar file to generate stub files. You’ll also need the appropriate WSDL files for the API you plan to use.

1.  Open a command prompt window and navigate to the location where your WSDL and WSC .jar files are.

2.  Generate the Java stub for the WSDL by using the following command in a command prompt window: `java –classpath path to WSC jar/WSC jar filename com.sforce.ws.tools.wsdlc path to WSDL/WSDL filename path to output stub jar and filename`. You might need to also include additional .jar files that WSC needs, such as Rhino or StringTemplate, in the `classpath` list, separated by semi-colons (on Windows) or colons (on Mac/Linux). See [Install the Web Services Connector (WSDL-Based APIs)](https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-wsc.md) for more information on Rhino and StringTemplate.


An example Windows command for generating the stub .jar file “enterprise_stub.jar” using the API version 29.0 WSC and the Enterprise WSDL might look something like this:

```nolang
java -classpath \testWorkspace\wsc\force-wsc-29.0.0.jar;
\testWorkspace\rhino1_7R4\js.jar;
\testWorkspace\stringTemplate\ST-4.0.7.jar;
\jdk\jdk1.7.0_17\lib\tools.jar 
  com.sforce.ws.tools.wsdlc
  \testWorkspace\wsdl\enterprise.wsdl
  \testWorkspace\stub\enterprise_stub.jar
```

Note that this example includes the Rhino and StringTemplate dependent .jar files in the `classpath`.

