---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a077fd4e20d6d8d2563f45edf94d883bc01f5a099ec24575427777454ce76f7
title: Download and Install Anypoint Studio (macOS)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/to-download-and-install-studio-ox.md
canonical_url: https://docs.mulesoft.com/studio/to-download-and-install-studio-ox
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e46feea8cb9e2d45b18f3d1a4862b3323a518d5add235713b06229723344139
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Download and Install Anypoint Studio (macOS)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Download Anypoint Studio and install it on macOS by moving the extracted package to your
Applications directory and opening it in a new or existing workspace.

1.  Download the Anypoint Studio installation file from the
    [Download Site](https://www.mulesoft.com/lp/dl/anypoint-mule-studio).

2.  Extract the Anypoint Studio package and move it to your `/Applications` directory.

3.  Open the extracted Anypoint Studio.

    1.  It is possible that Gatekeeper flags Studio as an unsafe application:

        ![You may see an error message that says Apple can’t check the file for malicious software and it won’t open](/mulesoft/current/en-us/studio/_images/studio-blocked-gatekeeper.png)

    2.  To open Studio, navigate to **System Preferences** > **Security and Privacy** and in the
        **General** tab select **Open Anyway**:

        ![An ](/mulesoft/current/en-us/studio/_images/open-anyway-gatekeeper.png)

4.  Click OK to accept the default workspace.

    - You must Use an absolute path when defining your workspace because Anypoint Studio does not
      expand the `~` tilde used in Unix and Linux systems.

      - If you choose to use an existing workspace, the workspace must be created with Studio 7.0 or
        later.
