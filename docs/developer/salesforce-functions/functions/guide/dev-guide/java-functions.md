---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09fa4a01b687aa8c4b44b1c5620b5fc0917c293056cffda48faaba84d9a105ba
title: Use Java Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/dev-guide/java-functions.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/java-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f2ede595361dfb135636034e700e6ed10e3f9da0e186a9d6768b34aaee59462
products:
  - Salesforce Platform
---
# Use Java Functions

If you're developing your function using Java, here are some considerations to keep in mind.

## Use the Salesforce SDK for Java Functions

Salesforce provides the Salesforce SDK for Java Functions specifically for functions written in Java. This SDK provides classes to securely and efficiently access Salesforce org resources.

Full reference documentation for the Salesforce SDK for Java Functions is here: [Salesforce SDK for Java Functions](https://developer.salesforce.com/docs/platform/functions/javasdk/JAVA_README.md).

## Use SalesforceFunction Input and Output Types

Your implementation of SalesforceFunction can use the following types for `T` (Function input) and `R` (Function output):

- `byte[]` for receiving and returning raw data. Use this type if any of the following types don't fit your use case. You will need to handle any conversion of the byte array to and from more specific data formats.
- `String` for receiving and returning _UTF-8_ encoded strings.
- Any [plain old Java object](https://en.wikipedia.org/wiki/Plain_old_Java_object). Use this type if you plan to use a simple data schema for your function input or output. For example, if your function needs to accept JSON input like:

```json
{
  "fieldOne": "Hello World!",
  "fieldTwo": 23
}
```

Your Java object might look like:

```java
public class FunctionInput {
    private String fieldOne;
    private int fieldTwo;

    public String getFieldOne() {
        return fieldOne;
    }

    public int getFieldTwo() {
        return fieldTwo;
    }
}
```

When your Java function runs, Salesforce Functions will handle converting the JSON data into your Java object.

- `com.fasterxml.jackson.databind.JsonNode` for accessing and returning raw _JSON_, parsed with [Jackson](https://github.com/FasterXML/jackson).
- `com.google.gson.JsonElement` for accessing and returning raw _JSON_, parsed with [Google Gson](https://github.com/google/gson).

## Use the Java Extension Pack for VS Code

If you're using VS Code, install the Java Extension Pack to get full Java support in VS Code, including the ability to debug Java functions. For installing the extension, see [Java Extension Pack](https://marketplace.visualstudio.com/items?itemName=vscjava.vscode-java-pack). For information on configuring and using the extension, see [Getting Started with Java in VS Code](https://code.visualstudio.com/docs/java/java-tutorial).

Note that the extension also provides a way to install the JDK, if you haven't already done so. See [Configure JDK](https://code.visualstudio.com/docs/java/java-project#_configure-jdk) for more details.

## Utilize Debugging

For debugging Java Functions in VS Code, add a "java" configuration to your VS Code's launch.json file. Your launch.json should look something like this:

```json
{
  // Use IntelliSense to learn about possible attributes.
  // Hover to view descriptions of existing attributes.
  // For more information, visit: https://go.microsoft.com/fwlink/?linkid=830387
  "version": "0.2.0",
  "configurations": [
    {
      "type": "java",
      "name": "Debug (Attach)",
      "request": "attach",
      "hostName": "127.0.0.1",
      "port": 9229
    }
  ]
}
```

Then, in [VS Code Run view](https://code.visualstudio.com/docs/editor/debugging), use the newly added "Debug (Attach)" launch configuration to start and debug your function. To provide a payload, you can start your function in VS Code terminal specifying the port and payload you want to use, for example:

```sh
sf run function --function-url http://localhost:8080 --payload '{"id": 12345}'
```

## Set and Access Environment Variables

Use the Salesforce CLI to set environment variables in your functions compute environments, and then access them in your Java function code as regular system variables. See [Environment Variables](https://developer.salesforce.com/docs/platform/functions/guide/envvars.md) for more details.

## Utilize Logs

Use the [SLF4J logging framework](http://www.slf4j.org/manual.html) for logging, as described in [Generate Log Information in Your Function Code](https://developer.salesforce.com/docs/platform/functions/guide/function-logging.md#generate-log-information-in-your-function-code).

## Test Considerations

You're free to use whatever Java test frameworks you need. Some frameworks to consider include:

- [JUnit](https://junit.org/junit5/) for creating tests and test harnesses. Note that version 5 is not required -- earlier versions of JUnit should work as well.
- [Mokito](https://site.mockito.org/) for creating mocks.
