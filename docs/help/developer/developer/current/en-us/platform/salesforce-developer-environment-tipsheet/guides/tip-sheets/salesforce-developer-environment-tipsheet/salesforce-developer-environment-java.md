---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de360ff8a0a1a3247de67eade8b63c4d92459279f627bfe2f1ab0de5a403ca00
title: Installing Java
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-java.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-java.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6e6fa9fd2dbd9af2ce324a037486746927154a06ec9a2f44dbc83fed62620fa
products:
  - Salesforce Platform
---

# Installing Java

You need the Java Developer Kit (JDK) version 8.0 or later to use Salesforce APIs. Java is a robust, cross-platform, widely used language that integrates well with Salesforce.

To install the JDK, you need a Windows, Mac OS X, or Linux system that has internet access. Depending on your system, you might also need administrator level access to install the JDK.

**note:** If you think you already have the JDK installed, use the steps listed in **Verifying your JDK install** to verify your version of Java. Most versions of Mac OS X and Linux come pre-installed with a version of the JDK.

The JDK is a development kit required to build Java applications. The JDK includes the Java Runtime Environment (JRE) which is required to run Java applications.

1.  Navigate to [http://www.oracle.com/technetwork/java/javase/downloads/index.html](http://www.oracle.com/technetwork/java/javase/downloads/index.html) in your browser on your local system. Download the latest version of the JDK for your operating system. Make sure you are downloading the JDK, and not the JRE.

2.  On Windows, double-click the installer executable and follow the steps to install the JDK and the included JRE to your local machine. On Mac OS X, open the .dmg file and double-click the installer package. On Linux, if you downloaded an .rpm file, in a command prompt window type `rpm —ivh jdk install rpm file`. If you downloaded a .tar file, extract the files from the tar archive and copy to a location of your choice.

3.  Add the JDK executables to your path.


    1.  On Windows, click **Start** | **Control Panel** | **System and Security** | **System** | **Advanced system settings**. Click **Environment Variables** and find the `PATH` variable in System variables. Add the location of the `bin` folder of the JDK installation path to the end of your path value. Your path might look something like: `%SystemRoot%\system32;%SystemRoot%;C:\Program Files\Java\jdk1.8.0_162_x64\bin`. Click **Ok** to apply the changes.

    2.  On Mac OS X or Linux, you must update your `$PATH` environment variable. On Mac OS X, you can also use the `java_home` command to set your Java paths.

**Verifying your JDK install**

To verify your JDK install, in a command prompt window type `java —version`. You should see something like:

```nolang
java version "1.8.0_162"
Java(TM) SE Runtime Environment (build 1.8.0_162-b12)
Java HotSpot(TM) 64-Bit Server VM (build 225.162-b12, mixed mode)
```

You can also verify that the Java compiler was properly installed by typing `javac —version` in a command prompt window. The output should look something like:

```nolang
javac 1.80_162
```

If you get an error indicating that either java or javac is an unknown executable, your installation might have failed, or you might not have set your path environment as described in Step 3.
