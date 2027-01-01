---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d56a6645d9f8acbe18ac1a3dd3ea4d38ed2a39612d972cfc5970b486a90c9dd3
title: Upload Group Census Data to a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_upload_group_census_data_to_a_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_upload_group_census_data_to_a_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fa317c55b595ea748e08d2d24dad39dde61e39be062afb7d18ac58c8440e8f3
description: To incorporate census information into a Group Benefits quote, upload it. The group member and dependent data in the census is used to create accurate quotes.
products:
  - Insurance
release: "264"
---
# Upload Group Census Data to a Quote

To incorporate census information into a Group Benefits quote, upload it. The group member and dependent data in the census is used to create accurate quotes.

1. On a quote, select one or more insurance products, such as a Dental Premium plan.
2. Click Upload Census to upload a new or existing CSV file with census data. The system uses the census data to calculate a rating for the selected products.
    
    ![Upload Census button on a Quote page with Upload New Census option selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_uploadcensus.png)
    
    You can choose an existing census that's already been uploaded or you can upload a new census.
3. If you're uploading a new census, map fields in source data to fields in Group Census Member records.
    
    - The number of fields to map is the same as the number of columns in the source file.
    - The field labels are the same as the column headings in the source file.
    - The field values displayed in the dropdown lists are populated from the Group Census Member object.![First Name, Last Name, and other field mappings for census data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_uploadcensus_mapfields.png)
4. Review and correct any data errors. If you skip this step, records with errors are not saved as group census members.
    
    ![Census member records with errors to fix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_fixmemberdataerrors.png)
    
    Uploaded group census members appear in a hierarchical tree view.![Uploaded census member grid](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_censustree.png)