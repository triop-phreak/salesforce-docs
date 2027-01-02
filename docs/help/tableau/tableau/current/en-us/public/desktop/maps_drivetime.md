---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27cecb72216bd7d97fc773113c78a812322c64db0d956db7f07edb04d0ce778c
title: Analyze Marks on a Map with Drive Time
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22386db109b833a53723344c1d0c6ac391e8177705ad5e4331069dc41b218884
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Skip to main content](#main-content)

# Analyze Marks on a Map with Drive Time

Starting in Tableau version 2026.2, you can use the Drive Time selection tool to select marks on a map based on travel time from a point. When you click and drag on the map, Tableau creates a drive-time boundary that selects all marks within the driving time you specify.

## When to use Drive Time selection

The drive time selection tool works with map visualizations that contain:

- Geographic coordinates like latitude and longitude.
- Location-based marks.
- Standard map layers.

This tool is useful when you want to:

- Analyze locations within a specific commute time.
- Understand your service area coverage.
- Plan sales territories based on how long it takes to drive there.
- Analyze retail sites based on local driving distances.

Keep the following points in mind when using the tool:

- **Time limit:** The maximum travel time is 60 minutes. Because of this, use the tool at a zoom level that shows a city rather than an entire state or country.
- **Road networks**: The tool works best with a built environment with roads. To verify that roads exist in your data area, turn on streets in your background map layers.
- **Internet required**: You must have an active internet connection to calculate driving boundaries.

### How the Drive Time selection tool compares to other selection tools

The unique benefit of Drive Time Selection is that it accounts for actual road networks, one-way streets, and highway restrictions. This provides a more realistic view of travel accessibility than a standard circle tool.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Selection tool</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rectangle</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radial</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lasso</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Drive Time</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Shape</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rectangle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Circle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Freeform path</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Drive-time polygon</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Basis</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visual boundary</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Straight-line distance</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visual boundary</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Travel time and routing</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Network required</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Yes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Extends past view</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Yes</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Yes</td></tr></tbody></table>

Like the Radial tool, the Drive Time selection tool can select marks that extend beyond your current map view. You don't need to zoom out to capture distant marks. If the road network carries the boundary past your screen view, those hidden marks stay selected.

## How to use Drive Time selection

### Step one: Activate the selection tool

You can activate Drive Time Selection in two ways:

- **From the toolbar:** On the map toolbar, select the Drive Time selection icon. ![drive time icon](/tableau/current/en-us/public/desktop/en-us/Img/Maps_iso_icon.png) This tool appears next to the Rectangular, Radial, and Lasso selection tools.
- Keyboard shortcut: Press T.

### Step two: Select an area on the map

- **Single selection:** Click and hold your starting point on the map, then drag outward to expand the drive-time boundary. The further you drag, the larger the driving time area becomes. Release the mouse button to finish. Tableau selects all marks inside the boundary.
- **Multi-selection**: To add to an existing selection, press and hold Ctrl (Windows) or Cmd (Mac) while you drag.
- **Clear a selection**: Select a blank area on the map, or switch to a different selection tool to select a new set of marks.

As you work with the tool, you will notice the following behavioral cues:

- The cursor changes shape to show you are in Drive Time Selection mode.
- A colored boundary line displays the drive-time area as you drag.
- The boundary updates dynamically in real time to show intermediate calculations while you adjust the drag distance.  
      
    ![drive time mark selection in action.](/tableau/current/en-us/public/desktop/en-us/Img/maps_iso_demo.gif)

Calculating how many EV level 3 charging stations there are within a 10-minute drive time of downtown Seattle.

### Troubleshoot Drive Time selection

I got a message saying I needed network access for Drive Time selection

Drive Time Selection relies on live map routing services to calculate precise boundaries. If you lose network access, the tool icon becomes gray and inactive. Tableau displays the message: "Network access required for Drive Time selection." If you encounter this issue, check your internet connection or verify with your administrator that your network firewall allows access to Mapbox and required map APIs.

The icon is gray or inactive

Check your active internet connection. Make sure your network firewalls allow traffic to map routing services.

The selection boundary looks uneven or asymmetrical

Drive-time calculations depend on real-world road systems. One-way streets, highways, turning restrictions, and local road layouts shape the final boundary.

No marks are selected

Verify that your map contains active marks inside the boundary area and that your underlying data includes valid geographic coordinates. You can also try to drag your cursor further outward to expand the Drive Time radius.

The keyboard shortcut isn't launching the Drive Time tool

Sometimes, the keyboard shortcut may not work as expected. If the shortcut fails, select the icon directly from the map toolbar.