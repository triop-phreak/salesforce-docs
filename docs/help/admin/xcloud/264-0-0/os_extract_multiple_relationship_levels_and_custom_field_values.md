---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d9ea6bb744ff499b8fa37342d42ccbf382bdfd1467a0c183e5847ac81ca0d5
title: Extract Multiple Relationship Levels and Custom Field Values (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_extract_multiple_relationship_levels_and_custom_field_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_extract_multiple_relationship_levels_and_custom_field_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f420939fc8084ee2580def1416281570bb7e9aa1d21c8261640030f99009a4be
description: For the managed package runtime, suppose you want to retrieve Contract data that includes the Version (parent) and the name of the user (grandparent) who created the Contract. You can use relationship notation with custom fields.
products:
  - Omnistudio
release: "264"
---
# Extract Multiple Relationship Levels and Custom Field Values (Managed Package)

For the managed package runtime, suppose you want to retrieve Contract data that includes the Version (parent) and the name of the user (grandparent) who created the Contract. You can use relationship notation with custom fields.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uKC/JlPtV4hQd5UkGQHPSPHBLYbx3.MetYvqEeWDl_DDR54).

You can traverse up to five levels of relationships using relationship notation. For example, the syntax for going up two levels is parent.grandparent.field, and for three levels, parent.grandparent.great-grandparent.field.

For custom fields, the relationship name matches the name of the field that references the parent object, except that the relationship name ends with `__r` instead of `__c`.

To use relationship notation:

1. Define an extraction step for the Contract object on the Omnistudio Data Mapper's Extract tab as follows:
    
    ![The Contract object has an Extract Output Path of Contract and a filter of ContractNumber = Number.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/contractrqextract.png)
2. Define Extract JSON Paths for the Contract Number, Active Contract Version Name, and Created By Name fields on the Data Mapper's Output tab as follows:
    
    ![Contract:ContractNumber is mapped to Number. Contract:vlocity\_cmt\_\_ActiveContractVersionId\_\_r.CreatedBy.Name is mapped to Creator. Contract:vlocity\_cmt\_\_ActiveContractVersionId\_\_r.Name is mapped to Version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/contractrqoutput.png)
    
    Note that the Extract JSON Path for the Name field of the vlocity\_cmt\_\_ContractVersion\_\_c object is `vlocity_cmt__ActiveContractVersionId__r.Name`. The name of the relationship that the Contract object has with the parent vlocity\_cmt\_\_ContractVersion\_\_c object is `vlocity_cmt__ActiveContractVersionId__r`. The second-level relationship name is `CreatedBy`. Depending on your industry, the namespace might be `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`.
3. Supply a Contract Number on the Preview tab. You get a Response such as this one:
    
    ```
    {
      "Creator": "Vlocity Admin",
      "Version": "Version 1",
      "Number": "00000105"
    }
    ```
4. See the SOQL query in the Debug Log. It looks like this:
    
    ```
    SELECT id, contractnumber, vlocity_cmt__activecontractversionid__r.name, vlocity_cmt__activecontractversionid__r.createdby.name FROM Contract WHERE (ContractNumber = '00000105')
    ```