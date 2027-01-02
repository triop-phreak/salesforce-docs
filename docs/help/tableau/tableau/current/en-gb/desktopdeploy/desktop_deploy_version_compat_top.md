---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5604a7c2b7b7f214bc2082889345fa0ce4302f06badfc123118c3442d9630b80
title: Tableau Version Compatibility
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42c3be2bec2239920fa5a32dcff927456d2ba946f2456ecef5a8bcdbaabe608b
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Tableau Version Compatibility

This article describes the different version number formats and how to find your version number. See [Finding and Resolving Compatibility Issues](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_compatibility.htm) for more information.

## Version number format

A _release upgrade_ is when Tableau offers new features and updates the look and feel of the product. A _maintenance upgrade_ ensures that the product includes security and bug fixes.

As of 2022.3, the version numbers for Tableau Desktop and Tableau Server, and Tableau Prep Builder, follow the same sequence.

In previous releases, version numbers didn't follow the same sequence. For example:

|   | Release Upgrade Example | First Maintenance Release Example |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop and Server | 2022.1 | 2022.1.1 |

Release versions often include a range of new features and updates. If you try and publish your updated workbook or flow to a previous version of Tableau Server, where those features don't exist, the workbook or flow becomes incompatible

There are no compatibility issues with _maintenance_ (or dot) release versions – for example, between Tableau Desktop version 2022.2.1 and Tableau Desktop 2022.2.2 or Tableau Desktop 2022.1.4 and Tableau Server version 2022.1.7.

There is one exception. Tableau sometimes introduces new connector support with a maintenance release. This can introduce compatibility issues between Tableau Desktop and Tableau Server if Tableau Desktop has been upgraded but Tableau Server hasn’t been.

## Finding the version

You can find the installed major and minor versions of your Tableau product by checking the release number from the UI.

### Tableau Prep Builder

To find the release version for your product, open Tableau Prep Builder, then in the top menu do one of the following:

- **Windows**: In the top menu, click Help > About Tableau Prep Builder or About Tableau Prep.
- **Mac**: In the top menu, click Tableau Prep Builder > About Tableau Prep Builder or Tableau Prep > About Tableau Prep.

### Tableau Prep Conductor

Tableau Prep Conductor was introduced as part of Data Management in Tableau Server version 2019.1. To schedule flows to run on Tableau Server, you must be using Tableau Server version 2019.1 or later and Tableau Prep Conductor must be enabled.

### Tableau Desktop

To identify which version of the product you are using, with Tableau Desktop open:

**Windows**

Select Help >About Tableau from the top menu.

**Mac**

Select Tableau >About Tableau from the top menu.

### Tableau Server

To find your version of Tableau Server, open Tableau Server in your web browser. In the top menu bar, click the information icon ![A question mark inside a circle.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_info_icon_server.png) in the top right corner and select About Tableau Server. A dialog opens that tells you which version of Tableau Server you are using

### Tableau Cloud

To find your version of Tableau Cloud, open Tableau Cloud in your web browser. In the top menu bar, click the information icon in the top right corner and select About Tableau Cloud. A dialog opens that tells you which version of Tableau Cloud you are using.

Tableau Prep Conductor was introduced as part of Data Management in Tableau Cloud version 2019.3. To schedule flows to run on Tableau Cloud, you must be using Tableau Cloud version 2019.3 or later and Tableau Prep Conductor must be enabled.

## Other articles in this section