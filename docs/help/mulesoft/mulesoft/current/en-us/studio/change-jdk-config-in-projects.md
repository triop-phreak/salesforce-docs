---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90b70c38a9e6b03eb014c1f5ac9d04761ed467be049e4f07cd3aa3c34f7f83c4
title: Select a Different Java Version to Run the Embedded Mule Runtime
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/change-jdk-config-in-projects.md
canonical_url: https://docs.mulesoft.com/studio/change-jdk-config-in-projects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e203d78c8c30ee177719dd5bb8b5b282b7763d68e52fa519e5bd64920085d45
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Select a Different Java Version to Run the Embedded Mule Runtime

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can select any of your installed JREs as the default Java runtime environment that Studio uses
to run your Mule project.

You can select the version of the JDK to use for the project that is compatible with the Mule
runtime version the project runs on.

If you change the Java or Mule runtime versions in your project, consider these facts:

- Mule runtime 4.4 and earlier works with Java 8 and 11.

- Mule runtime 4.6 works with Java 8, 11, and 17.

- Standard support for Java 8 and 11 ends in March 2025 for Mule 4.8 Edge and August 2025 for 4.6
  LTS, so plan your upgrade path for apps that are running on Java 8 or 11 accordingly.

- Studio 7.21 and later builds and runs projects on Java 17 by default. To use Mule 4.9 and later,
  upgrade your apps to run on Java 17.

## Mule Runtime and Java Compatibility in Studio

This table shows the compatibility between Mule runtime and Java versions in Studio:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Studio Version</th><th>Mule Runtime Version</th><th>Java 8</th><th>Java 11</th><th>Java 17</th></tr></thead><tbody><tr><td><p>7.22 and later</p></td><td><div><div><ul><li><p>4.13.x</p></li><li><p>4.12.x</p></li><li><p>4.11.x</p></li><li><p>4.10.x</p></li><li><p>4.9.x (LTS) and later</p></li><li><p>4.8.x</p></li><li><p>4.6.x (LTS)</p></li></ul></div></div></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td rowspan="4"><p>7.20</p></td><td><div><div><ul><li><p>4.8.x</p></li><li><p>4.6.x (LTS)</p></li></ul></div></div></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><div><div><ul><li><p>4.4.x</p></li></ul></div></div></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td></tr></tbody></table>

See the [Studio release notes](https://docs.mulesoft.com/studio/studio-release-notes) for the latest information about compatibility.

## Select the Java Version for All Your Studio Projects

1.  In Studio, click **Anypoint Studio**, and **Preferences**.

2.  Under **Java**, **Installed JREs**, select the JRE version to use.

    ![A table listing installed Java runtime environments with names, locations, and types](/mulesoft/current/en-us/studio/_images/installed-jres.png)

    If your installed JRE version doesn’t appear, you must configure it:

    1.  Go to **Add** and select your installed JRE type:

        - `MacOS X VM` for macOS.

        - `Standard VM` for macOS, Windows, and Linux.

    2.  Click **Next**.

    3.  In **JRE Home**, click **Directory** and select the folder where you have installed JRE.  
        For example, `/Library/Java/JavaVirtualMachines/jdk-11.0.3.jdk/Contents/Home`

    4.  In **JRE Name** type in a descriptive name for the JRE.  
        For example, `Java SE 11`.

    5.  Click **Finish**.

## Migrate Your Project to a Different Java Version

Studio 7.17.0 and later are compatible with Java 17. Upgrade modules and apps in your projects to
obtain its latest features.

1.  Right-click your Studio project.

2.  Go to **Build Path**, and click **Configure Build Path**.

3.  In the **Libraries** tab, select your **JRE System Library** and click **Edit**.

4.  Select the **Alternate JRE** option, and select your desired JRE from the dropdown menu.

    ![Edit Library window displaying the alternate JRE options.](/mulesoft/current/en-us/studio/_images/change-jdk-project.png)

If you select Java 17 for your project, Studio automatically searches Exchange and suggests
[the modules and connectors to upgrade](https://docs.mulesoft.com/studio/update-modules) to make your app compatible with Java 17.

If you find issues, you can [troubleshoot them](https://docs.mulesoft.com/studio/compatibility-issues-runtime-java) and then
[deploy your project to the appropriate environment](https://docs.mulesoft.com/studio/deploy-mule-application-task) with Java
compatibility checks.

## Verify Java 17 Tooling

In Studio 7.19.0 and later, your new Mule projects use JDK 17 by default and the bundled modules in
your Mule projects must be Java 17 compatible. If you have issues with the modules that use previous
versions of Java:

1.  Go to **Settings** > **Anypoint Studio** > **Tooling**.

2.  In the **Life cycle** section, select Java 17 as the Java virtual machine for Studio services.

3.  Click **Apply and Close**.

    The Studio services restart and the tooling instance restarts using Java 17.

Use the [Java 17 module compatibility tool](#verify-java-17-module-compatibility) to verify the
modules in your Mule project are Java 17 compatible.

## Verify Java 17 Module Compatibility

In Studio 7.19.0 and later, you can check if the modules in your Mule project are Java 17
compatible:

1.  Right-click the name of your project.

2.  Select **Mule** > **Java 17 Module Compatibility**.

    Studio analyzes the modules in your Mule project and shows the modules that aren’t Java 17
    compatible in the **Problems** tab.

3.  [Update the modules](https://docs.mulesoft.com/studio/update-modules) that aren’t Java 17 compatible.

![The problems tab is open, with one warning and three Java module compatibility notifications](/mulesoft/current/en-us/studio/_images/java-17-tooling.png)

## Configure FIPS 140-2 in Studio

Studio supports FIPS 140-2 security model for Java 8, 11, and 17.

### Configure FIPS 140-2 in Java 8

1.  Download the provider files from the
    [BouncyCastle](https://www.bouncycastle.org/download/bouncy-castle-java-fips/) website.

    - Provider: bc-fips-1.0.2.4

    - TLS: bctls-fips-1.0.19.jar

    - PKIX: bcpkix-fips-1.0.7.jar

2.  Install the required JAR files into your Studio embedded JDK 8. This example shows the command
    for a default macOS installation. The path to the `…​/jre/lib/ext/` directory can be different
    depending on your operating system and Studio version.

    ```bash
    cp bc-fips-1.0.2.4.jar bctls-fips-1.0.19.jar bcpkix-fips-1.0.7.jar /Applications/AnypointStudio.app/Contents/Eclipse/plugins/org.mule.tooling.jdk.v8.macosx.x86_64_1.3.4/Contents/Home/jre/lib/ext/
    ```

    The default path on Windows is
    `C:\AnypointStudio\plugins\org.mule.tooling.jdk.v8.win32.x86_1.3.4\jre\lib\ext`.

3.  Register the security providers in the `java.security` properties file, located in your JDK 8
    `…​/lib/security/` folder. Bouncy Castle must be the only provider.

    ```java
    #
    # List of providers and their preference orders:
    #
    security.provider.1=org.bouncycastle.jcajce.provider.BouncyCastleFipsProvider
    security.provider.2=org.bouncycastle.jsse.provider.BouncyCastleJsseProvider fips:BCFIPS
    # ...
    ```

4.  Save your changes.

5.  In Studio, go to your project, right click its folder, and select **Run configuration**.

6.  Go to the **Arguments** tab. In **VM arguments**, add:

    ```text
    -Dmule.security.model=fips140-2
    -Dorg.bouncycastle.fips.approved_only=true
    ```

7.  Run your application. The startup readout shows FIPS security model enabled.

    ```text
    * Mule Runtime and Integration Platform
    * Version: 4.6.21 Build: adffffac
    * MuleSoft, Inc.
    * For more information go to
    * https://www.mulesoft.com/platform/soa/mule-esb-enterprise
    *
    * Server started: 6/4/18 4:06 PM
    * JDK: 1.8.0_172 (mixed mode)
    * JDK properties:
      - java.vendor = Oracle Corporation
      - java.vm.name = Java HotSpot(TM) 64-Bit Server VM
      - java.home = /Library/Java/JavaVirtualMachines/jdk1.8.0_172.jdk/Contents/Home/jre
    * OS: Mac OS X (10.11, x86_64)
    * Host: your-hostname.local (10.250.0.81)
    * Security model: fips140-2 (1)
    * Mule services:
      - api-gateway-contract-service-1.0.0-mule-service.jar
      - mule-service-http-ee-1.1.1-mule-service.jar
      - mule-service-oauth-1.1.1-mule-service.jar
      - mule-service-scheduler-1.1.4-mule-service.jar
      - mule-service-soap-1.1.2-mule-service.jar
      - mule-service-weave-ee-2.1.2-mule-service.jar
    * Mule system properties:
      - mule.security.model = fips140-2
      - mule.base = /Users/your-user/AnypointStudio/studio-workspace/.mule
      - mule.home = /Users/your-user/AnypointStudio/studio-workspace/.mule
    ```

    <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>FIPS 140-2 security model is enabled.</td></tr></tbody></table>

### Configure FIPS 140-2 in Java 11 and Later

1.  Download the provider files from the
    [BouncyCastle](https://www.bouncycastle.org/download/bouncy-castle-java-fips/) website:

    - Provider: bc-fips-1.0.2.4

    - TLS: bctls-fips-1.0.19.jar

    - PKIX: bcpkix-fips-1.0.7.jar

2.  Copy the downloaded files to the embedded Mule runtime `…​/lib/boot` directory. The path to this
    directory can vary depending on your Studio and Mule runtime versions.

    ```bash
    cp bc-fips-1.0.2.4.jar bctls-fips-1.0.19.jar bcpkix-fips-1.0.7.jar /Applications/AnypointStudio.app/Contents/Eclipse/plugins/org.mule.tooling.server.4.9.ee_7.21.0.202508051502/mule/lib/boot
    ```

    The default path on Windows is
    `C:\AnypointStudio\plugins\org.mule.tooling.server.4.9.ee_7.21.0.202508051502\mule\lib\boot`.

3.  Delete the **wrapper.conf** file at
    `AnypointStudio\plugins\org.mule.tooling.server.4.9.ee_7.21.0.202508051502\mule\conf`.

4.  Edit
    `AnypointStudio\plugins\org.mule.tooling.server.4.9.ee_7.21.0.202508051502\mule\conf\wrapper.conf.template`
    and uncomment this line by deleting the starting **#** character:

    ```text
    wrapper.java.additional.21=--add-opens=java.base/sun.security.provider=org.bouncycastle.fips.core
    ```

5.  Edit
    `/Applications/AnypointStudio.app/Contents/Eclipse/plugins/org.mule.tooling.jdk.macosx.aarch64_1.4.1/Contents/Home/conf/security/java.security`
    to list only the BouncyCastle security providers.

    ```java
    security.provider.1=org.bouncycastle.jcajce.provider.BouncyCastleFipsProvider
    security.provider.2=org.bouncycastle.jsse.provider.BouncyCastleJsseProvider fips:BCFIPS
    ```

6.  In Studio, go to your project, right click its folder, and select **Run configuration**.

7.  Go to the **Arguments** tab. In **VM arguments**, add:

    ```text
    -Dmule.security.model=fips140-2
    -Dorg.bouncycastle.fips.approved_only=true
    ```

8.  Run your application. The startup readout shows FIPS security model enabled.

    ```text
    * Mule Runtime and Integration Platform
    * Version: 4.9.8 Build: adffffac
    * MuleSoft, Inc.
    * For more information go to
    * https://www.mulesoft.com/platform/soa/mule-esb-enterprise
    *
    * Server started: 8/10/21 5:12 PM
    * JDK: 11.0.11 (mixed mode)
    * JDK properties:
      - java.vendor = AdoptOpenJDK
      - java.vm.name = OpenJDK 64-Bit Server VM
      - java.home = /Library/Java/JavaVirtualMachines/adoptopenjdk-11.jdk/Contents/Home
    * OS: Mac OS X (11.5, x86_64)
    * Host: your-hostname.local (192.168.1.10)
    * Security model: fips140-2 (1)
    * Mule services:
      - ...
    * Mule system properties:
      - mule.security.model = fips140-2
      - mule.base = /Users/your-user/AnypointStudio/studio-workspace/.mule
      - mule.home = /Users/your-user/AnypointStudio/studio-workspace/.mule
    ```

    <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>FIPS 140-2 security model is enabled.</td></tr></tbody></table>

## See Also

- [Java Support](https://docs.mulesoft.com/general/java-support)

- [Troubleshoot Java and Mule Runtime Compatibility Issues](https://docs.mulesoft.com/studio/compatibility-issues-runtime-java)

- [FIPS 140-2 Compliance Support](https://docs.mulesoft.com/mule-runtime/latest/fips-140-2-compliance-support)
