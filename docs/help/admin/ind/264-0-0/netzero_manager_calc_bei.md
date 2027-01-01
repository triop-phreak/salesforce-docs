---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45e26cfa825b9467e2ce057f05c86693b264125bc288fb09dc125c20995ad6c7
title: Calculate Building Energy Intensities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calc_bei.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calc_bei.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa818636f21482f4ee3b8e10a8907ae9a713102ab70b2c8dc0d03c312541ff1a
description: The energy intensity values calculated for your commercial building records depend on the energy use records related to the building energy use records that match your building energy intensity record’s filters.
products:
  - Net Zero
release: "264"
---
# Calculate Building Energy Intensities

The energy intensity values calculated for your commercial building records depend on the energy use records related to the building energy use records that match your building energy intensity record’s filters.

When you set the averaging window start and end dates, your building energy intensity record factors the energy use records and weighs them against the number of days in your averaging window. Any overlapping energy use records for the same asset are included in this calculation when the records are within the range that you set in the building energy intensity record. This selection allows the most accurate benchmarking of your energy intensity values and further enhances the data gap filling methodology that leverages this benchmark.

Energy use records that don’t include the total building floor area aren’t included in the averaging set of a building energy intensity record.

If your building energy intensity record is locked, you can’t recalculate the building energy intensity. The **Recalculate** option isn’t available in the actions menu when the record is locked.