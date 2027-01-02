---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 80620743dad055f8a8e4e24314f668e777683f160b5fcc6fdad194618e5ca471
title: Duplicate a Project
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/design-center/design-duplicate-project.md
canonical_url: https://docs.mulesoft.com/design-center/design-duplicate-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 82e7de226cd7a7a2740752ebded969a0b8bcda5a6d0717f6c716701665932520
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
---
product: Design Center
---

# Duplicate a Project

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can duplicate projects in API Designer. You might want to duplicate a project if you need to
make extensive changes to the project without losing the original on which the duplicate project is
based.

Any dependencies that are listed in the original project are retained in the duplicate project.

## Before You Begin

- Ensure that the mocking service is not turned on.

- Ensure that the project is not in read-only mode.

## Procedure

1.  Open the project.

2.  Click the gear icon in the top-right corner of the editor.

3.  Select **Duplicate**.

4.  Name the duplicate project and click **Duplicate**.

## Result

API Designer opens a new browser tab that displays the new project. If the original project is in
the text editor, the duplicate project is opened in the text editor. If the original project is in
the visual editor, the duplicate project is opened in the visual editor.

If the original was in a sub-branch, the duplicate is on the same sub-branch.

The duplicate project is listed in Design Center’s project list.
