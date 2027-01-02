---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a4cf4d47b0863232756f2507c7b583b37bb8667182d4e71285732ef02a3b91d
title: Risk DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-risk_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-risk_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b203af8c4c3a85946937ef9f84049316e5b9c6cfa2053fe111aa39c1a655f96f
products:
  - Data 360
---
# Risk DLO Mappings

The Risk object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Risk](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Risk_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Risk DMO Object
The Risk DLO is mapped to the [Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-riskdmo-dmo.md).


![Mapping diagram for Risk DLO to Risk DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Risk_to_RiskDmo_def_v3.svg '{"class": "image-lg"}')
* The Risk DLO field **Category** maps to the Risk DMO Object **Category** field.
* The Risk DLO field **ConsequenceType** maps to the Risk DMO Object **ConsequenceTxt** field.
* The Risk DLO field **DataSourceObject** maps to the Risk DMO Object **DataSourceObjectId** field.
* The Risk DLO field **DataSource** maps to the Risk DMO Object **DataSourceId** field.
* The Risk DLO field **Description** maps to the Risk DMO Object **Description** field.
* The Risk DLO field **Id** maps to the Risk DMO Object **Id** field.
* The Risk DLO field **InherentRiskScore** maps to the Risk DMO Object **InherentRiskScore** field.
* The Risk DLO field **LastDetectedDate** maps to the Risk DMO Object **LastDetectedDateTime** field.
* The Risk DLO field **NextReviewDate** maps to the Risk DMO Object **NextReviewDate** field.
* The Risk DLO field **Rank** maps to the Risk DMO Object **RankNbr** field.
* The Risk DLO field **ResidualRiskScore** maps to the Risk DMO Object **ResidualRiskScore** field.
* The Risk DLO field **ResolvedDate** maps to the Risk DMO Object **ResolvedDateTime** field.
* The Risk DLO field **RiskName** maps to the Risk DMO Object **RiskName** field.
* The Risk DLO field **RiskType** maps to the Risk DMO Object **RiskType** field.
* The Risk DLO field **RiskSourceDate** maps to the Risk DMO Object **RiskSourceDateTime** field.
* The Risk DLO field **RiskSubjectId** maps to the Risk DMO Object **RiskSubjectId** field.
* The Risk DLO field **RiskSubjectObjectTxt** maps to the Risk DMO Object **RiskSubjectObjectTxt** field.
* The Risk DLO field **SeverityLevel** maps to the Risk DMO Object **SeverityLevel** field.
* The Risk DLO field **SourceSystem** maps to the Risk DMO Object **SourceSystemName** field.
* The Risk DLO field **Status** maps to the Risk DMO Object **Status** field.
* The Risk DLO field **Subcategory** maps to the Risk DMO Object **Subcategory** field.
