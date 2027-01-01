---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae26640032c3df812d96259c06ca2641c9cb928c0b5ab28e8da1bbc987b8784
title: Recalculate a Building Energy Intensity Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_recalc_bei.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_bei.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79295fb259bde7176ceca3503dc87fe163488a1d6836a9bceadda72135deeb2f
description: Recalculate your building energy intensity records whenever you update your data.
products:
  - Net Zero
release: "264"
---
# Recalculate a Building Energy Intensity Record

Recalculate your building energy intensity records whenever you update your data.

To change data or to recalculate values:

1. Unlock the building energy intensity record.
2. In the Building Energy Intensities tab, select a building energy intensity record.
3. From the actions menu, select **Recalculate**.

Recalculate runs the Calculate Building Energy Intensity data processing engine job to calculate the building energy intensity for commercial buildings.

Depending on the volume of data to calculate, you’ve to wait for some time before you see the calculated values. You can track the data processing engine job’s progress in Monitor Workflow Services. For more information about monitoring your running data processing engine jobs, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Updating the minimum or maximum building size on a commercial building type record isn’t factored into your recalculations. These fields are updated based on the values provided in the related building size category record. If you update the size information on the building size category, the values on any related building energy intensity records aren’t updated until you run a recalculation.