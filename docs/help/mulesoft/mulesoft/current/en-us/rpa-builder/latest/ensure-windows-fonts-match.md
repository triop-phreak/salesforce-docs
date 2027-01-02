---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f357e2017e592a22e588daf766e6b5422f90304c1a285ca06e9d221d9b7b047
title: Making Sure Windows Fonts Match
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/ensure-windows-fonts-match.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/ensure-windows-fonts-match
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e73179b06db2c4abf0abd97599700ae3423f57e8553cd39bd6aba90b0d38bf87
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Making Sure Windows Fonts Match

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Ensure that the window colors and fonts of the system a _Workflow_ is created on are identical to
the systems the _Workflow_ is going to run on. The window colors and fonts determine how windows are
displayed, including size, font and color of captions, buttons, and various control elements.

## Verifying Windows Color Schemes and Font Sizes

To access the color and font settings for Windows:

1.  Open the Windows **Personalization** settings.

    - Right-click on the Desktop and select **Personalize**, or

    - Open the **Start** menu and go to **Settings** > **Personalization**.

2.  Click the **Colors** tab and verify the settings.

    ![Windows settings showing color options](/mulesoft/current/en-us/rpa-builder/latest/_images/windows-settings-color.png)

3.  Click the **Fonts** tab and verify the settings.

    ![Windows settings showing font options](/mulesoft/current/en-us/rpa-builder/latest/_images/windows-settings-fonts.png)

4.  Ensure the fonts, sizes, and colors are identical on every machine where the _Workflow_ will run
    and also on the system used to record the _Workflow_.
