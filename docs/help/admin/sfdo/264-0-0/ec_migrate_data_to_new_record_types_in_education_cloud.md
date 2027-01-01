---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98a55278764998a7ddd38ac0f976e8318aa015ee57c902d0a2630cf2d56a55e2
title: Migrate Data to New Record Types in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_migrate_data_to_new_record_types_in_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_migrate_data_to_new_record_types_in_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d5d43f6a4ff4065064bb2496b8527ef319c91964a16f07b4264c2c6d354d28b
description: If required, you can migrate account and case data from your source org to new record types in Education Cloud.
products:
  - Education
release: "264"
---
# Migrate Data to New Record Types in Education Cloud

If required, you can migrate account and case data from your source org to new record types in Education Cloud.

1. Map the Record Type IDs in your source and target (Education Cloud) orgs.
2. Run the Data Processing Engine definitions as required, .
    
    - For Account: EDA\_to\_EdCloud\_IntOrg\_CoreObjects\_Account\_Domain00\_DPE04\_RecTypeChange
    - For Case: EDA\_to\_EdCloud\_IntOrg\_CoreObjects\_Case\_Domain00\_DPE10\_RecTypeChange
3. Provide the record type IDs in the source and target orgs as mapped.
    
    | Source Org Record Type ID Field | Target Org Record Type ID Field |
    | --- | --- |
    | Var\_Source\_EDA\_RecordTypeId\_1 | Var\_Target\_EDC\_RecordTypeId\_1 |
    | Var\_Source\_EDA\_RecordTypeId\_2 | Var\_Target\_EDC\_RecordTypeId\_2 |
    | Var\_Source\_EDA\_RecordTypeId\_3 | Var\_Target\_EDC\_RecordTypeId\_3 |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You can migrate up to three record types at a time. For additional record types, run the definitions again with the new record type IDs. For less than three record types in a run, provide NA where the record type ID isn't available.
4. Proceed to migrate the data.
    
    Source\_EDA\_RecordTypes data is available as Target\_EDC\_RecordTypes in your target (Education Cloud) org.