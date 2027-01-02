---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a625540845df8864a4052e01f25b41c2600b84bd4c16a7d92d05464323af9f85
title: Configure Anypoint Studio to Use Your Own JDK (Windows)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/change-jdk-for-studio-wx.md
canonical_url: https://docs.mulesoft.com/studio/change-jdk-for-studio-wx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3ba8902c4ff6cd4eeb63e1ac077b9a5ff3aa24c28cd8ac0b61fe06f64b6847c
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure Anypoint Studio to Use Your Own JDK (Windows)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Point Anypoint Studio on Windows to your own JDK by adding the `-vm` option to the
`AnypointStudio.ini` file. Studio then starts with the JDK installation that you specify instead of
its bundled JDK.

1.  Locate your `AnypointStudio.ini` file inside your Anypoint Studio installation directory.

2.  Add the `-vm` option to point to your specific JDK installation path.

    ```text
    -vm
    C:\Program Files\Java\jdk-11.0.11+9\bin\javaw.exe
    ```

    - The `-vm` option and the installation path must be on separate lines.

    - The value must be the full absolute or relative path to the Java executable, not just to the
      Java home directory.

    - The `-vm` option must occur after the other Studio-specific options (such as `-product`,
      `--launcher.*`, and so on), but before the `-vmargs` option.

      If you encounter **Java was started but returned exit code=1** while starting Anypoint Studio,
      modify the `-vm` argument to point to the `jvm.dll`:

      ```text
      -vm
      C:\Program Files\Java\jdk-11.0.11+9\jre\bin\server\jvm.dll
      ```
