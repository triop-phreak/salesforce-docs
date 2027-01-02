---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2907f6bdde2f1089499f9b28f772b538822f17d7523fbd42b4d1a0efcde02f78
title: Configure Anypoint Studio to Use Your Maven Installation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/configure-studio-to-use-your-own-maven.md
canonical_url: https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 13451bd06f389f2dcc6236ec5a7e1244afd0402cb93365210d8601c82e0f70b4
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure Anypoint Studio to Use Your Maven Installation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio comes bundled with Maven but you can use Studio with an external Maven installation
as well.

1.  Open Studio

2.  Go to Studio preferences:

    - In macOS, go to **Anypoint Studio > Settings**.

    - In Windows, go to **Anypoint Studio > Preferences**.

3.  In the Preferences panel, go to **Anypoint Studio > Maven**.

4.  Deselect **Use embedded Maven Installation**.

5.  Click **Browse** next to the **Maven installation home directory** field.

6.  Select your Maven root installation path and click **Open**.

7.  Click **Test Maven Configuration** to verify your Maven configuration in Studio is correct.

    ![Maven options highlighted in the Anypoint Studio preferences window](/mulesoft/current/en-us/studio/_images/maven-preferences.png)

8.  Click **Apply and Close**.

## See Also

- [Maven Preferences Reference](https://docs.mulesoft.com/studio/maven-preferences-reference)
