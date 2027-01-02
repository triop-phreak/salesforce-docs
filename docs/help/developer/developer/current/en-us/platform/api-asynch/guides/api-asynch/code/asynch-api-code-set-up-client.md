---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b42a7f10bd9580536dda6cadde70197c5027ed9db830ef653ceb3ef0e1d3b9b
title: Set Up Your Client Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/code/asynch-api-code-set-up-client.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code-set-up-client.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f03e875ca704cb1842f17ea2ace912c5538e1c41610e2d5f609783b050f5c408
products:
  - Salesforce Platform
---

# Set Up Your Client Application

The Bulk API uses HTTP GET and HTTP POST methods to send and receive XML or JSON content, so it’s simple to build clients in the language of your choice. This task uses a Java sample and the Salesforce Web Service Connector (WSC) toolkit provided by Salesforce to simplify development. WSC is a high-performing web service client stack implemented using a streaming parser. The toolkit has built-in support for the basic operations and objects used in the Bulk API.

## Before You Begin

Review the library here:

[https://github.com/forcedotcom/wsc](https://github.com/forcedotcom/wsc)

To download the Salesforce WSC toolkit:

1.  Browse to [http://mvnrepository.com/artifact/com.force.api/force-wsc](http://mvnrepository.com/artifact/com.force.api/force-wsc) or [https://repo1.maven.org/maven2/com/force/api/force-wsc/](https://repo1.maven.org/maven2/com/force/api/force-wsc/)

2.  Navigate to the version of WSC that matches the API version you’re using.

3.  Click `force-wsc-XX.X.X-uber.jar`, and save the file to a local directory.

## Next Steps

The Bulk API doesn’t provide a login operation, so you must use the SOAP API to login.

To download the partner WSDL and compile it to Java classes with the WSC toolkit:

1.  Log in to your Developer Edition Salesforce account. You must log in as an administrator or as a user who has the “Modify All Data” permission. Logins are checked to ensure they are from a known IP address. For more information, see [Security and the API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm) in the SOAP API Developer Guide.
2.  From Setup, in the Quick Find box, enter `API`, then select **API**.
3.  Right-click **Partner WSDL** to display your browser's save options, and save the partner WSDL to a local directory.
4.  Compile the partner API code from the WSDL using the WSC compile tool:

    ```nolang
    java -classpath pathToJar\force-wsc-XX.X.X-uber.jar com.sforce.ws.tools.wsdlc pathToWSDL\wsdlFilename .\wsdlGenFiles.jar
    ```

    For example, if `force-wsc-XX.X.X-uber.jar` is installed in `C:\salesforce\wsc`, and the partner WSDL is saved to `C:\salesforce\wsdl\partner`:

    ```nolang
    java -classpath C:\salesforce\wsc\force-wsc-XX.X.X-uber.jar com.sforce.ws.tools.wsdlc C:\salesforce\wsdl\partner\partner.wsdl .\partner.jar
    ```

The `force-wsc-XX.X.X-uber.jar` file and the generated `partner.jar` are the only libraries needed in the classpath for the code examples in the following sections.
