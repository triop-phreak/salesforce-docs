---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16804dc4812db1799cf584115089412e539062c482408ff45aab1457bd474fae
title: Make Sure Your IDE Is Configured for Java
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-make-sure-your-ide-is-configured-for-java.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-make-sure-your-ide-is-configured-for-java.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 693a242cb5400d5968a62bd510f47e8f4cbb9ff45887a77ce5cae07a91f7281f
products:
  - Industry Solutions
---
# Make Sure Your IDE Is Configured for Java

Many integrated development environments (IDEs) are configured for Java by default. If your IDE isn't, make sure to add the Java features you need. For example, the Visual Studio Code IDE has an Extension Pack for Java.

To configure Visual Studio Code:

1.  Click the Extensions icon and type `java` in the search field. Find **Extension Pack for Java** and click **Install**.

2.  If a message on the Extension Pack for Java tab says you must install Java or a higher version of Java, click the button and run the installation.

3.  Locate the home folder for Java. For example:

    ```nolang
    /Library/Java/JavaVirtualMachines/temurin-11.jdk/Contents/Home
    ```

4.  Open the Visual Studio Code Settings tab. To open Settings on a Mac, type command-comma.

5.  Type `java.home` in the Settings tab search field.

6.  Select **User**, then click the **Edit in settings.json** link.

7.  Add the path to the Java home folder to the `settings.json` file and save the file. For example:

    ```nolang
    {
      "java.home": "/Library/Java/JavaVirtualMachines/temurin-11.jdk/Contents/Home"
    }
    ```

[Get the Sample Orchestrator Code for CacheManagement APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-get-the-sample-orchestrator-code-for-cachemanagement-apis.md)
