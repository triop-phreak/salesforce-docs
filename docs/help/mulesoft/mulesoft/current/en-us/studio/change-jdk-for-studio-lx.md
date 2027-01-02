---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ecea98010ee6779de4809bcfae409a43d8912f94d544f87ce52b25c18c50654f
title: Configure Anypoint Studio to Use Your Own JDK (Linux)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/change-jdk-for-studio-lx.md
canonical_url: https://docs.mulesoft.com/studio/change-jdk-for-studio-lx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3cf7202a13334feed18b99c948fcb62eca16d91866050f029a0504f5315dcfad
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure Anypoint Studio to Use Your Own JDK (Linux)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Point Anypoint Studio on Linux to your own JDK by adding the `-vm` option to the
`AnypointStudio.ini` file. Studio then starts with the JDK installation that you specify instead of
its bundled JDK.

1.  Locate your `AnypointStudio.ini` file in `/usr/lib/anypointstudio/anypointstudio.ini`.

2.  Add the `-vm` option to point to your specific JDK installation path.

    ```text
    -vm
    /opt/jdk-11.0.11+9/bin/java
    ```

    - The `-vm` option and the installation path must be on separate lines.

    - The value must be the full absolute or relative path to the Java executable, not just to the
      Java home directory.

    - The `-vm` option must occur after the other Studio-specific options (such as `-product`,
      `--launcher.*`, and so on), but before the `-vmargs` option.
