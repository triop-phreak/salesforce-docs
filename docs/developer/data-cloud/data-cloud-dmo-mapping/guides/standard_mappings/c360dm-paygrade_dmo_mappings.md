---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe4e4d8d1509e4101fd47259577c732d895aee417993184c641bad66e1ec26dc
title: PayGrade DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-paygrade_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-paygrade_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1beae60df0300243a44b8d1c44b463e1ec6c9ead8534342562501d2561291f19
products:
  - Data 360
---
# PayGrade DLO Mappings

The PayGrade object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PayGrade](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PayGrade_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PayGrade DMO Object
The PayGrade DLO is mapped to the [PayGrade DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-paygradedmo-dmo.md).


![Mapping diagram for PayGrade DLO to PayGrade DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PayGrade_to_PayGradeDmo_def_v3.svg '{"class": "image-lg"}')
* The PayGrade DLO field **Code** maps to the PayGrade DMO Object **CodeText** field.
* The PayGrade DLO field **DataSourceObject** maps to the PayGrade DMO Object **DataSourceObjectId** field.
* The PayGrade DLO field **DataSource** maps to the PayGrade DMO Object **DataSourceId** field.
* The PayGrade DLO field **Description** maps to the PayGrade DMO Object **Description** field.
* The PayGrade DLO field **ExternalReferenceUrl** maps to the PayGrade DMO Object **ExternalReferenceUrl** field.
* The PayGrade DLO field **Id** maps to the PayGrade DMO Object **Id** field.
* The PayGrade DLO field **Mapped_Effective_From_Date** maps to the PayGrade DMO Object **EffectiveFromDate** field.
* The PayGrade DLO field **Mapped_Effective_To_Date** maps to the PayGrade DMO Object **EffectiveToDate** field.
* The PayGrade DLO field **MaximumSalary** maps to the PayGrade DMO Object **MaximumSalaryAmount** field.
* The PayGrade DLO field **MinimumSalary** maps to the PayGrade DMO Object **MinimumSalaryAmount** field.
* The PayGrade DLO field **Name** maps to the PayGrade DMO Object **NameInterfaceField** field.
