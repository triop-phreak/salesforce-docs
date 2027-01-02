---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7664192e97bb0912d3019f2b9046389966929503ccc91f40838ca2e5f49b141
title: Guide for Java Developers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/utam/guide/java-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/utam/guide/java-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab5e3e83b35c55f1d474f37afece8383abbfe55cf96407462198a2ca57a4fece
products:
  - Salesforce Platform
---
# Guide for Java Developers

This document explains how to configure the UTAM compiler, generate UTAM Java page objects, and use them in a UI test. Examples of tests and setup are available in the [Java recipes repo](https://github.com/salesforce/utam-java-recipes).

If you write mobile UI tests using Appium, see these [additional steps](#mobile-setup) to set up your environment.

## Compiler setup

**note:** We use Maven for page object generation as part of the build process. You can use an alternative tool rather than Maven if you prefer. We don't mandate a particular version of the Maven plugins. Use the plugin versions that work best for your setup.

There are two main phases in the generation of UTAM page objects:

1. Delete the previously generated page objects if they exist (cleanup phase)
2. Create new files with generated page objects (generation phase)

An example of a `pom.xml` file that's configured to first delete previously generated page objects and then generate new page objects can be found in the [Java recipes repo](https://github.com/salesforce/utam-java-recipes/blob/main/utam-preview/pom.xml).

### Prerequisites

We require Java version 11 or higher.

If you're using a Java version higher than version 11, follow these steps as a prerequisite for generating UTAM page objects:

1. In the directory containing your Maven `pom.xml` file, create a directory called `.mvn`.
2. In that directory, create a file called `jvm.config` with the following contents:

```
--add-exports=jdk.compiler/com.sun.tools.javac.api=ALL-UNNAMED --add-exports=jdk.compiler/com.sun.tools.javac.code=ALL-UNNAMED --add-exports=jdk.compiler/com.sun.tools.javac.file=ALL-UNNAMED --add-exports=jdk.compiler/com.sun.tools.javac.parser=ALL-UNNAMED --add-exports=jdk.compiler/com.sun.tools.javac.tree=ALL-UNNAMED --add-exports=jdk.compiler/com.sun.tools.javac.util=ALL-UNNAMED
```

This file is required for Java versions greater than 11 to generate UTAM page objects, but optional for version 11. Note carefully that to use previously
compiled UTAM page objects, this step is not required. An example of this directory and file can be
found in the [Java recipes repo](https://github.com/salesforce/utam-java-recipes/blob/main/utam-preview/pom.xml).

#### Cleanup phase

To remove the previously generated page objects, the example uses `maven-clean-plugin`. The plugin configuration defines which files need to be deleted relative to the project root.

```xml
          <filesets>
            <fileset>
              <directory>src/main/java/utam</directory>
              <includes>
                <include>**</include>
              </includes>
              <excludes>
                <exclude>**/utils/**/*.java</exclude>
              </excludes>
              <followSymlinks>false</followSymlinks>
            </fileset>
          </filesets>
```

**note:** Remember to remove both generated page objects and imperative utilities if you use them.

#### Generation phase

To run the compiler and generate new page objects, the example uses `exec-maven-plugin` with two mandatory arguments:

- `--config` points to the JSON file with the compiler configuration. The format of the configuration file is described in the next section.
- `--compilerRoot` points to the root folder for all paths in the configuration file.

The page object generation runner is implemented in the `utam.compiler.EntryPoint` class that's part of the `utam-compiler` package.

To configure the Java compiler, create a JSON configuration file and fill the **required** properties with appropriate settings for your project. Those properties don't have a default fallback value in Java. Enter values for those properties in the configuration file before running the compiler.

**tip:** We recommend `utam.config.json` as the name of the compiler configuration file.

#### Format of the compiler configuration JSON file

Here's an example of a valid configuration for the Java compiler.

```json
{
  "pageObjectsRootDir": "/src/main/resources/spec",
  "pageObjectsFileMask": "(.*)\\.utam\\.json$",
  "pageObjectsOutputDir": "/src/main/java",
  "resourcesOutputDir": "/src/main/resources",
  "unitTestsOutputDir": "/src/test/java",
  "unitTestsRunner": "junit",
  "namespaces": [],
  "version": null,
  "copyright": null,
  "module": null,
  "profiles": null,
  "lintingOutputFile": "utam-lint.sarif",
  "lint": null
}
```

This section lists all the options supported by the Java compiler. For each option, we describe its JSON type, its default value, if it's required or not, and what it does.

By default, generated Java page objects are in the `utam.pageobjects` Java package. You can override the default package name by setting the `namespaces` option.

In Java, you must pass a `--compilerRoot` runtime argument to the compiler to set the root directory for the compiler, against which all paths are resolved.

**`pageObjectsRootDir`**

- Type: `String`
- Default: none
- **Required**

The path to the root directory containing JSON page objects. The compiler looks recursively in the root directory for declarative JSON page objects and [extensions](https://developer.salesforce.com/docs/platform/utam/guide/imperatives.md).

**`pageObjectsFilesMask`**

- Type: `String`
- Default: `"(.*)\\.utam\\.json$"`

The file mask pattern used by the compiler to find input JSON page objects. It tells the compiler where to find the source JSON page objects relative to the root directory. Declare the file mask as a regular expression.

**`pageObjectsOutputDir`**

- Type: `String`
- Default: none
- **Required**

The relative path from the root directory to the target directory for generated page objects. The
compiler generates compiled Java classes from the JSON page objects and puts them in the output directory.

**`resourcesOutputDir`**

- Type: `String`
- Default: none
- **Required**

The target folder for generated resources, such as profile configurations.

**`unitTestsOutputDir`**

- Type: `String`
- Default: none

The root folder where unit tests are generated.

**`unitTestsRunner`**

- Type: `"none" | "junit" | "testng"`
- Default: `"none"`

The type of unit test runner. Used to generate unit tests that target that specific runner.

**`namespaces`**

- Type: `List<Namespace>`
- Default: none

`namespaces` is a list of mappings between a folder in `pageObjectsRootDir` and the package name prefix for generated page objects. This option allows you to generate different Java packages for JSON page objects in different folders. By default, generated Java page objects are in the `utam.pageobjects` Java package.

A mapping consists of a `pathMatch` and a `typeMatch`.

- `pathMatch` is a matching pattern for a folder in `pageObjectsDirectory` to search for JSON page objects.

- `typeMatch` is a descriptor for the generated page object Java classes from the JSON page objects in `pathMatch`

Let's look at an example configuration file.

```json
{
  "pageObjectsRootDir": "/src/main/resources/spec",
  "pageObjectsFileMask": "(.*)\\.utam\\.json$",
  "pageObjectsOutputDir": "/src/main/java",
  "namespaces": [
    {
      "typeMatch": "utam-lightning",
      "pathMatch": ".*/lightning"
    },
    {
      "typeMatch": "utam-custom",
      "pathMatch": ".*/custom"
    }
  ]
}
```

A JSON page object in `/src/main/resources/spec/lightning/input.utam.json` generates a `utam.lightning.pageobjects.Input` Java page object.

A JSON page object in `/src/main/resources/spec/custom/input.utam.json` generates a `utam.custom.pageobjects.Input` Java page object.

**`version`**

- Type: `String`
- Default: the current date and time

Version is an optional string that is propagated as `@version` in the generated page object Javadoc.
For example, if the version is set:

```json
{
  "version": "Spring '22"
}
```

The generated Javadoc in the code is:

```java
/**
 * ...
 * @version Spring '22
 */
```

If the version isn't set, the current date and time is used:

```java
/**
 * ...
 * @version 2022-12-01 09:12:01
 */
```

**`copyright`**

- Type: `String[]`
- Default: none

An optional array of strings that is added at the top of the generated page object.
If the copyright is set:

```json
{
  "copyright": ["Copyright (c) 2022, salesforce.com, inc.", "All rights reserved."]
}
```

The generated Javadoc in the code is:

```java
/**
 * Copyright (c) 2022, salesforce.com, inc. All rights reserved.
 */
package pageobjects;

public interface MyPageObject extends PageObject {
  //....
}
```

**`module`**

- Type: `String`
- Default: none

The name of the module used to generate [injections config](#set-up-injection-config-for-interfaces). It's a mandatory configuration parameter if the UTAM compiler generates page objects for [interfaces](https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/interfaces.html).

**`profiles`**

- Type: array of objects
- Default: none

Used in injections config. See [interfaces](https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/interfaces.html).

**`lintingOutputFile`**

- Type: `String`
- Default: `utam-lint.sarif`

If [linting](https://developer.salesforce.com/docs/platform/utam/guide/linting.md) is enabled, the SARIF report is generated after compilation and written to this file.

**`lint`**

The object for the linting configuration. See [linting](https://developer.salesforce.com/docs/platform/utam/guide/linting.md).

**`interruptCompilerOnError`**

- Type: `boolean`
- Default: true

By default, the compiler interrupts execution if a compilation error occurs. If this parameter is set to `false`, the compiler continues to generate other page objects, combines all compilation errors into one report, and throws an error at the end. All the errors are added to the `utam.errors.txt` file and printed to the console.

## Test setup

After you generate UTAM page objects, you can create a UI test that uses the page objects. Before your test can interact with the UI, UTAM needs to have access to a driver and to certain configuration parameters.

For Java, configure WebDriver in code by first creating an instance of `UtamLoaderConfig`. Set all configuration parameters, such as [implicit and explicit timeouts](https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/explicit-waits.html#explicit-wait-timeout) on `UtamLoaderConfig`. Then, create an instance of `UtamLoader`, which is the object that can create UTAM page objects.

Add this code in a test class or in a super class or utility class that you can call from a test.

```java
import java.time.Duration;
import utam.core.framework.consumer.UtamLoader;
import utam.core.framework.consumer.UtamLoaderConfig;
import utam.core.framework.consumer.UtamLoaderConfigImpl;
import utam.core.framework.consumer.UtamLoaderImpl;
import utam.core.selenium.factory.WebDriverFactory;

// ...

  UtamLoaderConfig config = new UtamLoaderConfigImpl();
  // configure timeouts
  config.setImplicitTimeout(Duration.ofSeconds(0));
  config.setExplicitTimeout(Duration.ofSeconds(60));

  // webDriver is an instance of org.openqa.selenium.WebDriver
  UtamLoader loader = new UtamLoaderImpl(config, webDriver);
```

For an example using this configuration code, see the [utam-java-recipes](https://github.com/salesforce/utam-java-recipes/blob/main/utam-tests/src/test/java/utam/base/UtamWebTestBase.java) repo.

Now, a test can create UTAM page objects by calling the `UtamLoader.load()` method.

An instance of the WebDriver can be created in the same class as the configuration code or elsewhere. UTAM provides a utility that can create an instance of the driver. Here's an example for Chrome:

```java
import org.openqa.selenium.WebDriver;
import utam.core.driver.DriverType;
import utam.core.selenium.factory.WebDriverFactory;

// ...

  System.setProperty("webdriver.chrome.driver",  "my path to chromedriver here");
  WebDriver driver = WebDriverFactory.getWebDriver(DriverType.chrome);
```

## Set up injection config for interfaces

If your UI tests use [UTAM interfaces](https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/interfaces.html), you need to set up [injection configs](https://developer.salesforce.com/docs/platform/utam/references/utam-grammar/interfaces.html#interface-implementation-resolution-at-run-time).

### Find injection configs in consumed modules

Injection config is generated with page objects. It can be located:

- in the resources folder of your local generated page objects
  ![injection-java](https://developer.salesforce.com/docs/media/utam/injection-java.png)
- at the root of the artifact that you consume. Example for [Salesforce Page Objects](https://developer.salesforce.com/docs/platform/utam/guide/test-sf-applications.md):
  ![dependencies](https://developer.salesforce.com/docs/media/utam/dependencies.png)

### Add injection configs to UtamLoader

- Create a `utam.loader.json` JSON loader config file at the root of your test resources (usually `src/test/resources`).

- Add an `injectionConfigs` property with a list of all injection configuration files from the modules that your tests consume.

  To cover all consumed modules, our config should be:

  ```json
  {
    "injectionConfigs": [
      "vanilla-js-components/profile.config.json",
      "utam-salesforceapp-pageobjects.config.json",
      "ui-utam-pageobjects.config.json",
      "ui-spec.config.json",
      "base-components.config.json"
    ]
  }
  ```

- Pass the name of the file to the constructor of UtamLoaderConfig

  ```java
  config = new UtamLoaderConfigImpl("utam.loader.json");
  ```

### Set active profile

Setting the active profile affects which implementing class is picked. A common example is mobile tests, which need to set the current platform.

```java
config.setProfile(MobilePlatformType.fromDriver(driver));
```

After the profile is set, UtamLoader knows how to pick up the right implementation based on the dependency injections config `utam-salesforceapp-pageobjects.config.json`, which looks like this:

```json
{
  "platform": {
    "ios_tablet": [
      {
        "interface": "utam.pageObjects.auth.AddConn",
        "implementation": "utam.pageObjects.auth.AddConnIOSTabletImpl"
      }
    ]
  }
}
```

This particular config means that if the active profile is "ios_tablet", and `UtamLoader.load(AddConn.class)` is invoked, the loader should instantiate the `AddConnIOSTabletImpl` class.

## Mobile setup

To execute a test using a UTAM page object against a local simulator or emulator, the UTAM framework needs to know your local environment through system properties for Java or a wdio configuration file for JavaScript.

These properties are common for both iOS and Android platforms:

- the installation location for Appium package (appium)
- the installation location for NodeJS (nodejs)
- bundleID (app.bundleid)
- test device name (ios.device/android.device)
- test application package location (ios.app/android.app)

  ```java
  System.setProperty("nodejs", "/usr/local/bin/node");
  System.setProperty("appium", "/usr/local/lib/node_modules/appium/");
  System.setProperty("app.bundleid", "com.salesforce.chatter");
  ```

  - For iOS:

    ```java
    System.setProperty("ios.device", "iPhone 8 Plus");
    System.setProperty("ios.app", "<path to iOS test app>");
    ```

  - For Android:

    ```java
    System.setProperty("android.app", "<path to Android test app>");
    // initial activity (app.activity), Android only
    System.setProperty("app.activity", "com.salesforce.chatter.Chatter");
    ```

### Appium setup

For Java, a test must use `AppiumServerFactory` to start an Appium server and `WebDriverFactory` to start an Appium session using the Appium server.

```java
appiumService = AppiumServerFactory.getAppiumServer()

// For iOS:
driver = WebDriverFactory.getWebDriver(DriverType.ios, appiumService, desiredCapabilities);

// For Android:
driver = WebDriverFactory.getWebDriver(DriverType.android, appiumService, desiredCapabilities);
```

## Write UI tests

See examples in the [Java recipes repo](https://github.com/salesforce/utam-java-recipes).

## Code completion (IntelliSense) for UTAM JSON files

The JSON schema for UTAM page objects is available at [Schema Store](https://json.schemastore.org/utam-page-object.json).

Most source code editors or IDEs support code completion (IntelliSense) for `.utam.json` file extensions either automatically or through configuration.

### Example automatic schema mapping by IntelliJ IDEA

In IntelliJ IDEA, no configuration is needed and the IDE automatically identifies schema from [Schema Store](https://www.schemastore.org/json/) for `.utam.json` files as shown below.

![IntelliJ IDEA screenshot](https://developer.salesforce.com/docs/media/utam/intellij-automatic-schema.png)

### Example configuration for Eclipse

In Eclipse, add a catalog entry for the JSON schema.

![Eclipse JSON Schema configuration](https://developer.salesforce.com/docs/media/utam/eclipse-json-configuration.png)
