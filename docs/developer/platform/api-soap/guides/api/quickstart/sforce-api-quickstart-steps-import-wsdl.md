---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f088f6e580ec2714138b1d0f4b3a730bb0e0989816f8bcf8bb24629cbe117df
title: "Step 3: Import the WSDL File Into Your Development Platform"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/quickstart/sforce-api-quickstart-steps-import-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-quickstart-steps-import-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 351e256b89ca4c5d5c1b66e5653fb767c058eb70f167e8c7cf5a9805763398ff
products:
  - Salesforce Platform
---

# Step 3: Import the WSDL File Into Your Development Platform

After you have the WSDL file, import it into your development platform so that your development environment can generate the necessary objects for use in building client Web service applications in that environment. This section provides sample instructions for WSC and Microsoft Visual Studio. For instructions about other development platforms, see your platform's product documentation.

**note:** The process for importing WSDL files is identical for the enterprise and partner WSDL files.

## Instructions for Java Environments (WSC)

Java environments access the API through Java objects that serve as proxies for their server-side counterparts. Before using the API, you must first generate these objects from your organization's WSDL file.

Each SOAP client has its own tool for this process. For WSC, use the `wsdlc` utility.

**note:** Before you run `wsdlc`, you must have the WSC JAR file installed on your system and referenced in your classpath.

The basic syntax for `wsdlc` is:

```java
java -classpath pathToJAR/force-wsc-XX.X.X-uber.jar com.sforce.ws.tools.wsdlc pathToWsdl/WsdlFilename​ pathToOutputJar/OutputJarFilename
```

This command generates an output jar file based on the specified WSDL file. After the output jar file is created, reference it along with the WSC .jar file (for example, `force-wsc-57.0.0-uber.jar`) in your Java program to create a client application.

## Instructions for Microsoft Visual Studio

Visual Studio languages access the API through objects that serve as proxies for their server-side counterparts. Before using the API, you must first generate these objects from your organization's WSDL file.

After you have the proxy classes for the server-side objects, ensure that you specify whether you have set any values on non-string fields. For more information, see [Implementation Considerations](https://developer.salesforce.com/docs/platform/api/concepts/implementation-considerations.md#net-non-string-fields-and-the-enterprise-wsdl).

Visual Studio provides two approaches for importing your WSDL file and generating an XML Web service client: an IDE-based approach and a command-line approach. This walkthrough describes how to import your WSDL file through the IDE.

**note:** Before you begin, the first step is to create an application or open an existing application in Visual Studio. In addition, you need the generated WSDL file, as described in [Generating the WSDL File for Your Organization](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-quickstart-steps-generate-wsdl.md).

An XML Web service client is any component or application that references and uses an XML Web service. It isn’t necessarily a client-based application. In fact, in many cases, your XML Web service clients can be other Web applications, such as Web Forms or even other XML Web services. When accessing XML Web services in managed code, a proxy class and the .NET Framework handle all of the infrastructure coding.

To access an XML Web service from managed code:

1.  Name your project `Walkthrough` or change the `using` directive in the following sample to _`your_project_name.web_reference_name`_. Then, add a Web reference to your project for the XML Web service that you want to access. The Web reference creates a proxy class with methods that serve as proxies for each exposed method of the XML Web service.
2.  Add the namespace for the Web reference.
3.  Create an instance of the proxy class and then access the methods of that class as you would the methods of any other class.

You can add either a .NET 2.0 style Web reference or a .NET 3.0 style Service reference, depending on your version of Visual Studio and preferred developer environment. A .NET 3.0 style reference uses services like SoapClient instead of SforceService.

To add a Web reference:

**note:** These steps are different depending on the version of Visual Studio that you're using. For more information, see _Adding and Removing Web References_ in the Visual Studio documentation.

1.  In the Project menu, select **Add Service Reference**, select **Advanced**, and then select **Add Web Reference**.
2.  In the URL box of the Add Web Reference dialog box, type the URL to obtain the service description of the XML Web service you want to access, such as:

    C:\WSDLFiles\enterprise.wsdl

3.  To retrieve information about the XML Web service, click **Go**.
4.  In the Web reference name box, rename the Web reference to `sforce`, which is the name you use for this Web reference.
5.  To add a Web reference for the target XML Web service, click **Add Reference**.
6.  Visual Studio retrieves the service description and generates a proxy class to interface between your application and the XML Web service.

**note:** If you’re using Visual Basic .Net 1.1 and the enterprise WSDL, modify the generated Web service client to overcome a bug in Visual Studio's client generation utility. The API exposes two objects ( [Case](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm) and [Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm)) whose names conflict with Visual Basic keywords. When the classes that represent these objects are created, Visual Studio wraps the class names with brackets (`[Case]` and `[Event]`). This is the method by which you can reuse keywords.

Unfortunately, in the definition of the `SObject` class, Visual Studio doesn’t wrap Case and Event to class references in the `System.Xml.Serialization.XmlIncludeAttribute` that are part of the `SObject` definition. To work around this problem in Visual Studio, edit the `XmlIncludeAttribute` settings for Case and Event, as shown in the example. These edits don’t apply to C# and only apply when using the enterprise version of the WSDL.

```nolang
     System.Xml.Serialization.XmlIncludeAttribute(GetType([Event])), _

     System.Xml.Serialization.XmlIncludeAttribute(GetType([Case])), _
```
