---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf2814d9460a283eec509cb4f94aadc3df5524828865e19ed780f72c5a426db
title: Aggregation Steps for autoRateDrivers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_aggregation_steps_for_autoratedrivers_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_aggregation_steps_for_autoratedrivers_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a911b1302b908f91f36f01eb1ad68fa1a9f1d4230a0d0b367d34cec2f1a0dbc4
description: "autoRateDrivers includes aggregation steps that calculate aggregated premiums per driver for specific coverages:"
products:
  - Insurance
release: "264"
---
# Aggregation Steps for autoRateDrivers

autoRateDrivers includes aggregation steps that calculate aggregated premiums per driver for specific coverages:

1. Calculates the rated driver Bodily Injury & Property Damage (BIPD) by averaging the driverBIPD outputs from each run of the calculation steps.
    
    If one driver has been rated twice because they're in two driver+vehicle sets, this step averages their BIPD rating and returns one value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This works the same way and for the same reason for all the following aggregation steps.
2. Calculates the rated driver Uninsured Motorist (UM) by averaging driverUM outputs from each run of the calculation steps.
3. Calculates the rated driver Medical payments (MED) by averaging driverMED outputs from each run of the calculation steps.
4. Calculates the rated driver comprehensive (CCD) by averaging driverCCD outputs from each run of the calculation steps.
5. Calculates the rated driver Collision (COLL) by averaging driverCOLL outputs from each run of the calculation steps.