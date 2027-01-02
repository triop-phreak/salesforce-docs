---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 507dfaf3c8d6756a1966146fc2e40142ac80e0d45cbcfd006c0c6942d73cd3a9
title: Using Anypoint Studio to Configure Scripting Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/scripting-module/latest/scripting-module-studio.md
canonical_url: https://docs.mulesoft.com/scripting-module/latest/scripting-module-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec71520267b5c20979fb4a97837de3fa7628fa14935188f6843ee3993a48e73b
description: MuleSoft Documentation Site
products:
  - Scripting Module
release: "2.1"
latest: true
---
---
product: Scripting Module
version: 2.1
is-latest-version: true
---

# Using Anypoint Studio to Configure Scripting Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio (Studio) editors help you design and update your Mule applications, properties, and
configuration files.

To add and configure Scripting module in Studio:

1.  [Create a Mule project](#create-mule-project).

2.  [Add the module to your Mule project](#add-connector-to-project).

3.  [Configure a source for the module flow](#configure-input-source).

4.  [Add the Execute operation to the flow](#add-connector-operation).

5.  [Configure other module fields](#configure-other-fields).

When you run the connector, you can view the app log to check for problems, as described in
[View the App Log](#view-app-log).

If you are new to configuring connectors in Studio, see
[Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio).
If, after reading this topic, you need additional information about the module fields, see the
[Scripting Module Reference](https://docs.mulesoft.com/scripting-module/latest/scripting-reference).

## Create a Mule Project

In Studio, create a new Mule project in which to add and configure the module:

1.  In Studio, from the main menu, select **File > New > Mule Project**.

2.  Enter a name for your Mule project and click **Finish**.

## Add the Module to Your Mule Project

Add Scripting module to a Mule project to automatically populate the XML code with the module’s
namespace and schema location, as well as add the required dependencies to the project’s `pom.xml`
file:

1.  In the **Mule Palette** view, click **(X) Search in Exchange**.

2.  In **Add Modules to Project**, type `scripting module` in the search field.

3.  Click **Scripting module** in **Available modules**.

4.  Click **Add**.

5.  Click **Finish**.

Adding a module to a Mule project in Studio does not make that module available to other projects in
your Studio workspace.

## Configure an Input Source

A source initiates a flow when a specified condition is met. You can configure one of these input
sources to use with the Scripting module:

- `HTTP Listener`, which initiates a flow each time it receives a request on the configured host and
  port

- `Scheduler`, which initiates a flow when a time-based condition is met

For example, to configure `HTTP Listener`, follow these steps:

1.  In the **Mule Palette** view, select **HTTP** > **Listener**.

2.  Drag **Listener** to the Studio canvas.

3.  On the **Listener** configuration screen, optionally change the value of the **Display Name**
    field.

4.  Specify a value for the **Path** field.

5.  Click the plus sign (+) next to the **Connector configuration** field to configure a global
    element that can be used by all instances of `HTTP Listener` in the app.

6.  On the **General** tab, specify connection information.

7.  On the **TLS** tab, optionally specify TLS information.

8.  On the **Advanced** tab, optionally specify reconnection information, including a reconnection
    strategy.

9.  Click **Test Connection** to confirm that Mule can connect with the specific server.

10. Click **OK**.

## Add the Execute Operation to the Flow

When you add a module operation to your flow, you immediately define a specific operation for that
module to perform.

To add the Execute operation for Scripting module, follow these steps:

1.  In the **Mule Palette** view, select **Scripting module** and then select **Execute**.

2.  Drag the **Execute** operation onto the Studio canvas to the right of the source.

3.  Click **Execute** to open the Execute configuration tab.

4.  Use one of the following two options to install and configure a `jsr-223`\-compliant engine:

    - In the **Required Libraries** section, click **Configure…​** and select one of the following
      options to search and install the engine:

      - Add recommended libraries  
        Install the Groovy engine as recommended. This option appears only if you did not previously
        install Groovy.

      - Use local file  
        Browse a local file for the required engine library and install it.

      - Add Maven dependency  
        Browse the engine dependency and install it.

    - In the `pom.xml` file, manually add the engine between:

      - `<sharedLibraries>` tags under the `<configuration>` section

      - `<dependency>` tags under the `<dependencies>` section

5.  In the **General** section of the **Execute** tab, click the refresh button to update the engine
    values list for the operation.

6.  In **Engine**, select the installed engine.

7.  Provide your script code in the **Code** text box.  
    Additionally, you can load script code from an external file by using a
    [file configuration property](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties#_file_properties).

In Studio, configuring the Jython engine looks like this:

![Installing engine using Configure button](/mulesoft/current/en-us/scripting-module/latest/_images/scripting-configure-button.png)

Figure 1. Installing engine using Configure button

In the `pom.xml` file, manually adding the Jython engine looks like this:

```xml
<build>
	<plugins>
		<plugin>
			<groupId>org.apache.maven.plugins</groupId>
			<artifactId>maven-clean-plugin</artifactId>
			<version>3.0.0</version>
		</plugin>
	  <plugin>
			<groupId>org.mule.tools.maven</groupId>
			<artifactId>mule-maven-plugin</artifactId>
			<version>${mule.maven.plugin.version}</version>
			<extensions>true</extensions>
			<configuration>
				<sharedLibraries>
          <sharedLibrary>
            <groupId>org.python</groupId>
            <artifactId>jython-standalone</artifactId>
          </sharedLibrary>
        </sharedLibraries>
      </configuration>
			</plugin>
		</plugins>
	</build>

<dependencies>
  <dependency>
    <groupId>org.python</groupId>
    <artifactId>jython-standalone</artifactId>
   <version>2.7.2</version>
  </dependency>
</dependencies>
```

In Studio, the Scripting module configuration with script code looks like this:

![Scripting module configuration with script code](/mulesoft/current/en-us/scripting-module/latest/_images/scripting-studio-flow.png)

Figure 2. Scripting Module configuration with script code

In the **Configuration XML** editor, the XML looks like this:

```xml
<scripting:execute engine="python" doc:name="Script">
    <scripting:code>
      def factorial(n):
          if n == 0: return 1
	  return n * factorial(n-1)

      result = factorial(10)
    </scripting:code>
</scripting:execute>
```

In Studio, the loaded script using an external file looks like this

![Script code using an external file](/mulesoft/current/en-us/scripting-module/latest/_images/scripting-studio-file-config.png)

Figure 3. Script code using an external file

In the **Configuration XML** editor, place the script in between `<scripting:code>` tags, as
follows:

```xml
<scripting:execute engine="python">
    <scripting:code >${file::script.py}</scripting:code>
</scripting:execute>
```

## Configure Other Module Fields

You can configure other additional fields for the Execute operation, such as **Parameters**,
**Target Variable**, and **Target Value**.

### Parameters Parameter

Use the **Parameters** parameter to define input values for the script to use through DataWeave. For
the DataWeave expression to work correctly, you must combine the output types of the parameters, in
which keys are strings and values are any object. Reference the parameters by name to use them as
binding variables, for example:

`factorial(initialValue + int(payload))`

To configure this parameter for Scripting module:

1.  Select the name of the connector in the Studio canvas.

2.  In the **General** section, add parameter values in the **Parameters** field.

In Studio, the parameters configuration looks likes this:

![Script using parameters](/mulesoft/current/en-us/scripting-module/latest/_images/scripting-studio-parameters.png)

Figure 4. Script using parameters

In the **Configuration XML** editor, the XML looks like this:

```xml
<scripting:execute engine="python" >
	<scripting:code >def factorial(n):
	if n == 0: return 1
	return n * factorial(n-1)
result = factorial(initialValue + int(payload))</scripting:code>
	<scripting:parameters ><![CDATA[#[{
        initialValue: 3
    }]]]></scripting:parameters>
</scripting:execute>
```

### Target Variable and Target Value

Use the **Target Variable** parameter to define the name of a variable in which to place the
operation’s output, and the **Target Value** parameter to define an expression to evaluate against
the operation’s output. The outcome of that expression is stored in the target variable.

To configure these parameters for Scripting module:

1.  Select the name of the connector in the Studio canvas.

2.  On the **Advanced** tab, define **Target Variable** and **Target Value** as the
    [target](https://docs.mulesoft.com/mule-runtime/latest/target-variables) of the scripting execution.

In Studio, the target variable and target value configuration looks like this:

![Advanced settings](/mulesoft/current/en-us/scripting-module/latest/_images/scripting-studio-target.png)

Figure 5. Script Target Variable and Target Value

In the **Configuration XML** editor, the XML looks similar to the following:

```xml
<scripting:execute engine="python" target="variableName">
    <scripting:code >${file::script.py}</scripting:code>
</scripting:execute>
```

## View the App Log

To check for problems, you can view the app log as follows:

- If you’re running the app from Anypoint Studio, the output is visible in the Anypoint Studio
  console window.

- If you’re running the app using Mule from the command line, the app log is visible in your OS
  console.

Unless the log file path is customized in the app’s log file (`log4j2.xml`), you can also view the
app log in the default location `MULE_HOME/logs/<app-name>.log`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Using Anypoint Studio to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)

- [Scripting module Reference](https://docs.mulesoft.com/scripting-module/latest/scripting-reference)

- [Salesforce Help](https://help.salesforce.com)
