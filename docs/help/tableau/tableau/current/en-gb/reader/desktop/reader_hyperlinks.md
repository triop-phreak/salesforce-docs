---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7da8ac4b778dfdf404cdeb51148da35292167f957f62c1b02a3200537ad1b8c4
title: Using Actions to Access Linked Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/en-gb/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7d15879a428634d9e40a658ddd8d798d560040fbbcd874913f867ad89c2ce81
description: Some views might contain actions, which relate information in one view with other views or link to external information
---
[Skip to main content](#main-content)

# Using Actions to Access Linked Data

Some views might contain _actions_, which relate information in one view with other views or link to external information. Actions add context to the data and can connect the analytical results to web pages, files and other worksheets. For example, a view that shows the home sales in a specific neighbourhood might contain links to census data for the neighbourhood, to a satellite image of the house and to another worksheet showing similar houses in the area.

There are three kinds of actions that you might see in Reader :

- Filter Actions – A filter action uses a selection in one view to filter the data shown in another view.
- Highlight Actions i A highlight action uses a selection in one view to highlight related data in another view.
- URL Actions. – A URL action points to a web page, file, or other web resource.

An action can be set up to run simply by hovering over a mark, selecting a mark or right-clicking a mark and selecting a menu option.

Note: Hyperlinks are not always visible for every worksheet and mark. Because hyperlinks are mapped to specific fields in the data source, links are only available for the worksheets that use the mapped fields and for marks that contain the necessary parameters.

For example, the view below shows a URL link from a map view in Reader to a satellite image of a specific location.

![](/tableau/current/en-gb/reader/desktop/en-gb/Img/links3_522x470.png)