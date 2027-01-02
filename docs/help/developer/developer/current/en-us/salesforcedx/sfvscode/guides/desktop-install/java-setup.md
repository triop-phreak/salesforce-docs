---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6e24c1e58be89ed7629ec300c0eef994892fface050ef47004349c5ceb53856
title: Java Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/desktop-install/java-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/java-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8473fd641e8780f79e14060e7bf912d30a47a2445e8713cdee0a9f7ccdf9f0fb
products:
  - Salesforce Platform
---
# Java Setup

The Apex Language Server, included as part of the Salesforce Apex Extension for VS Code, depends on the Java Platform, Standard Edition Development Kit (JDK). It supports all versions of Java greater than 11, but we recommend using JDK version 21 for optimal performance. By default, the extension attempts to locate your local Java installation by looking for a `JAVA_HOME` or `JDK_HOME` environment variable on your computer. If the extension can't find your Java installation, or if you want it to use a different installation, change the `salesforcedx-vscode-apex.java.home` setting.

## Download and Install JDK

You can download the JDK from one of these locations.

### Adoptium

[Adoptium](https://adoptium.net) provides prebuilt OpenJDK binaries for free without authentication or complications.

1. Navigate to the [Adoptium JDK 21](https://adoptium.net/?variant=openjdk21) download page.
2. Select the installer applicable to your system.
3. Download and open the downloaded file and complete the installation steps.

### Zulu

Zulu Java builds are TCK-tested and free to download and use without restrictions.

1. Navigate to the [Zulu JDK 21](https://www.azul.com/downloads/?package=jdk#zulu) download page.
2. Scroll down to Java Version **Java 21 (LTS)**.
3. Select your OS.
4. Select your Architecture.
5. Select your Java Package (JDK).
6. Click the **Download** button..
7. Once the file is downloaded, open it and complete the installation steps.

### Oracle Java 21

1. Navigate to the [Oracle JDK 21](https://www.oracle.com/java/technologies/downloads/#java21) download page.
2. Click the download link that applies to your OS.
3. If prompted to log in, use your Oracle account.
4. Once the file is downloaded, open it and complete the installation steps.

**note:** Installing from the executable correctly installs Java in the standard Java Home path (C:\Program Files\) making setting the JDK path straightforward.

## Update JDK Path

Update the salesforcedx-vscode-apex.java.home setting to the full pathname of the Java Runtime that is used to launch your Apex server.

1. Select **File** > **Preferences** > **Settings** (Windows or Linux) or **Code** > **Settings...** > **Settings** (macOS).
2. Search for `apex`.
3. Change the `salesforcedx-vscode-apex.java.home` setting to the full pathname of your Java Runtime. Do not set it to the Java executable itself.

**note:** This pathname can’t point to a location inside your project folder. Also note that backslashes must be escaped on Windows.

![Apex Java Setting](https://developer.salesforce.com/media/vscode/apex-java-home-setting.png)

Some examples of folder paths to the Java 21 runtime:

**MacOS**:

```json
{
  "salesforcedx-vscode-apex.java.home": "/Library/Java/JavaVirtualMachines/temurin-21.jdk/Contents/Home"
}
```

**Windows**:

```json
{
  "salesforcedx-vscode-apex.java.home": "C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.3.9-hotspot"
}
```

**Linux**:

**Pop! OS 20.04 (installation via aptitude)**:

```json
{
  "salesforcedx-vscode-apex.java.home": "/usr/lib/jvm/java-21-openjdk-amd64"
}
```

**Arch Linux (installation via AUR using package `jdk21-adoptopenjdk`)**:

```json
{
  "salesforcedx-vscode-apex.java.home": "/usr/lib/jvm/java-21-adoptopenjdk"
}
```

## Troubleshooting Tips

- If you see an error message that your Java version is not supported, open the Output tab on the bottom panel of VS Code. Filter by 'Apex'. Also review the 'Problems' tab to see that the Apex Language Server has been able to start.
- For Windows, ensure you are escaping the path to your JDK location appropriately.

  If your Java version is located at the following path:

              `C:\Program Files\Java\jdk-21`

  Your Java Home path should like this:

              `C:\\Program Files\\Java\\jdk-21`

## Advanced Setup

By default, a JVM allocates up to one fourth of the system's physical memory to the Apex Language Server process. If you are working on projects with more memory requirements, use the `salesforcedx-vscode-apex.java.memory` setting to override the defaults. Use this setting to specify the maximum size of memory allocation in megabytes and in multiples of 1024.

```json
{
  "salesforcedx-vscode-apex.java.memory": 4096
}
```
