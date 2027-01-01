---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13d0406f0a751822d653300d1af5397023a5aabdfaf9852df262039229e420fd
title: Energy Use Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_energy_use_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_energy_use_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d477834dc6c2ee8b3b7970f19f1f6b1e84ddf971b831fe8e2c6a942a6a4bcd17
description: The energy use record determines the consumption data type that you enter. Though optional fields in an energy use record aren’t used for calculations, you can enter information in these fields to trigger auto-calculations. Altering the emissions factors of energy use records don’t change or recalculate the record.
products:
  - Net Zero
release: "264"
---
# Energy Use Records

The energy use record determines the consumption data type that you enter. Though optional fields in an energy use record aren’t used for calculations, you can enter information in these fields to trigger auto-calculations. Altering the emissions factors of energy use records don’t change or recalculate the record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note To track emissions by business region, associate the energy use record with an emissions source.

To adjust emissions inputs for factors that aren’t explicitly delineated, manually enter values for energy use records for supplemental scope 1 emissions, scope 2 market-based emissions, scope 2 location-based emissions, and scope 3 emissions. Use Flow Builder to populate data for these fields based on custom calculations. For more information, see the [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm) documentation.

#### See Also

- [Upload Data by Using CSV Data Management for Industries](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_upload_data_using_csv_data_management.htm&release=264.0.0&type=5 "Use CSV File Import to upload environmental, social, and governance (ESG) data such as energy use information in bulk into Net Zero Cloud objects. After you upload a file, select the matching object, match CSV column headers to Salesforce fields, validate, and upsert or insert records.")