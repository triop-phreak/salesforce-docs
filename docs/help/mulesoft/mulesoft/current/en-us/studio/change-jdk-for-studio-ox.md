---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cde29d717e149c557b053554191934b179678cbd8cad66ee722d737e6fb48e82
title: Configure Anypoint Studio to Use Your Own JDK (macOS)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/change-jdk-for-studio-ox.md
canonical_url: https://docs.mulesoft.com/studio/change-jdk-for-studio-ox
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af615d4e329d5fdde8db24af8a5d6723ff212139360e37e48a87c22027140e61
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure Anypoint Studio to Use Your Own JDK (macOS)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Point Anypoint Studio on macOS to your own JDK by adding the `-vm` option to the
`AnypointStudio.ini` file. Studio then starts with the JDK installation that you specify instead of
its bundled JDK.

1.  Go to your `/Applications` folder, right click the `AnypointStudio` package and select **Show
    Package Contents**.

2.  Go to `Contents` > `Eclipse`, and open the `AnypointStudio.ini` file.

3.  Add the -vm option to point to your specific JDK installation path.

    ```text
    -vm
    /Library/Java/JavaVirtualMachines/jdk-11.0.11+9/Contents/Home/bin/java
    ```

    - The `-vm` option and the installation path must be on separate lines.

    - The value must be the full absolute or relative path to the Java executable, not just to the
      Java home directory.

    - The `-vm` option must occur after the other Studio-specific options (such as `-product`,
      `--launcher.*`, and so on), but before the `-vmargs` option.
