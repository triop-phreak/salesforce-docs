---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92d0648d2ff7384bdd6bc48623eb61c01608538a4abc97149c21a4aedd2353a3
title: StandardObjectNameChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-change-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc2192e3d1ea21804b1fbcbce8e7143ce895ee5d82a0ff3823d5b65e68d9fee4
products:
  - Industry Solutions
---

# StandardObjectNameChangeEvent

A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

## Supported Calls

`describeSObjects()`

## Special Access Rules

- Not all objects may be available in your org. Some objects require specific feature settings and permissions to be enabled.
- For more special access rules, if any, see the documentation for the standard object. For example, for AccountChangeEvent, see the special access rules for Account.

## Change Event Name

Change events are available for all custom objects and a subset of standard objects. The name of a change event is based on the name of the corresponding object for which it captures the changes.

- Standard Object Change Event Name

  - :
    

    ```nolang
    <Standard_Object_Name>ChangeEvent
    ```

    Example: `AccountChangeEvent`

- Custom Object Change Event Name

  - :
    

    ```nolang
    <Custom_Object_Name>__ChangeEvent
    ```

    Example: `MyCustomObject__ChangeEvent`

## Change Event Fields

The fields that a change event can include correspond to the fields on the associated parent Salesforce object, with a few exceptions. For example, AccountChangeEvent fields correspond to the fields on Account.

The fields that a change event doesn’t include are:

- The `IsDeleted` system field.
- The `SystemModStamp` system field.
- Any field whose value isn’t on the record and is derived from another record or from a formula, except roll-up summary fields, which are included. Examples are formula fields. Examples of fields with derived values include `LastActivityDate` and `PhotoUrl`.

Each change event also contains header fields. The header fields are included inside the `ChangeEventHeader` field. They contain information about the event, such as whether the change was an update or delete and the name of the object, like Account.

In addition to the event payload, the event schema ID is included in the `schema` field. Also included is the event-specific field, `replayId`, which is used for retrieving past events.

## Event Message Example

The following example is an event message in JSON format for a new account record creation.



```nolang
{
  "schema": "IeRuaY6cbI_HsV8Rv1Mc5g",
  "payload": {
    "ChangeEventHeader": {
      "entityName": "Account",
      "recordIds": [
        "<record_ID>"
      ],
      "changeType": "CREATE",
      "changeOrigin": "com/salesforce/api/soap/51.0;client=SfdcInternalAPI/",
      "transactionKey": "0002343d-9d90-e395-ed20-cf416ba652ad",
      "sequenceNumber": 1,
      "commitTimestamp": 1612912679000,
      "commitNumber": 10716283339728,
      "commitUser": "<User_ID>"
    },
    "Name": "Acme",
    "Description": "Everyone is talking about the cloud. But what does it mean?",
    "OwnerId": "<Owner_ID>",
    "CreatedDate": "2021-02-09T23:17:59Z",
    "CreatedById": "<User_ID>",
    "LastModifiedDate": "2021-02-09T23:17:59Z",
    "LastModifiedById": "<User_ID>"
  },
  "event": {
    "replayId": 6
  }
}
```

## API Version and Schema

When you subscribe to change events, the subscription uses the latest API version and the event messages received reflect the latest field definitions. For more information, see [API Version and Event Schema](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm#cdc_event_schema.htm) in the _Change Data Capture Developer Guide_.

## Usage

For more information about Change Data Capture, see [Change Data Capture Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm).

## Objects That Support Change Events

The following objects have associated ChangeEvent objects.

- [AccountAccountRelation](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-accountaccountrelation.md)
- [AccountContactRelation](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-accountcontactrelation.md)
- [AirTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelemssnfctr.htm)
- [AirTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_airtravelenrgyuse.htm)
- [AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assessmentindicatordefinition.htm)
- [AssetAccountParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetaccountparticipant.htm)
- [AssetContactParticipant](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetcontactparticipant.htm)
- [AssetMilestone](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_assetmilestone.htm)
- [BldgEnrgyIntensity](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensity.htm)
- [BldgEnrgyIntensityCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_vehassetenrgyusecnfg.htm)
- [BldgEnrgyIntensityVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgenrgyintensityval.htm)
- [BldgSizeCategory](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_bldgsizecategory.htm)
- [BusOperProcParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-busoperprocparticipant.md)
- [CmplControlParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplcontrolparticipant.md)
- [CmplControlVersionTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplcontrolversiontest.md)
- [CmplCtrlVerTestExecution](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplctrlvertestexecution.md)
- [CmplPolicyParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplpolicyparticipant.md)
- [CmplValidationProcedure](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocedure.md)
- [CmplVldProcdParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvldprocdparticipant.md)
- [ComplianceTest](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-compliancetest.md)
- [CmplValidationProcdParam](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocdparam.md)
- [CmplValidationProcdVer](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocdver.md)
- [ContactContactRelation](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-contactcontactrelation.md)
- [CrbnEmssnScopeAlloc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopealloc.htm)
- [CrbnEmssnScopeAllocVal](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_crbnemssnscopeallocval.htm)
- [ElectricityEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_electricityemssnfctrset.htm)
- [FrgtHaulingEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingemssnfctr.htm)
- [FrgtHaulingEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_frgthaulingenrgyuse.htm)
- [GeneratedWaste](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_generatedwaste.htm)
- [GenericVisitTask](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittask.htm)
- [GenericVisitTaskContext](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_genericvisittaskcontext.htm)
- [GnrcVstKeyPerformanceInd](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvstkeyperformanceind.htm)
- [GnrcVstTaskContextRelation](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_gnrcvsttaskcontextrelation.htm)
- [GroundTravelEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelemssnfctr.htm)
- [GroundTravelEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_groundtravelenrgyuse.htm)
- [HotelStayEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayemssnfctr.htm)
- [HotelStayEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_hotelstayenrgyuse.htm)
- [InflationRate](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_inflationrate.htm)
- [LeadLineItem](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadlineitem.htm)
- [LeadPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_leadpreferredseller.htm)
- [OpportunityPreferredSeller](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_opportunitypreferredseller.htm)
- [OtherEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrset.htm)
- [OtherEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_otheremssnfctrsetitem.htm)
- [PartyRelationshipGroup](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-partyrelationshipgroup.md)
- [PartyRoleRelation](https://developer.salesforce.com/docs/group-membership-households/standard-objects/sforce-api-objects-partyrolerelation.md)
- [PcmtEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrset.htm)
- [PcmtEmssnFctrSetItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_pcmtemssnfctrsetitem.htm)
- [RecordAlert](https://developer.salesforce.com/docs/atlas.en-us.254.0.industries_reference.meta/industries_reference/sforce_api_objects_recordalert.htm)
- [RefrigerantEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_refrigerantemssnfctr.htm)
- [RegulationParticipant](https://developer.salesforce.com/docs/process-compliance-navigator/standard-objects/sforce-api-objects-regulationparticipant.md)
- [RentalCarEmssnFctr](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_rentalcaremssnfctr.htm)
- [RentalCarEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_rentalcarenrgyuse.htm)
- [Scope3CrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3crbnftprnt.htm)
- [Scope3EmssnSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3emssnsrc.htm)
- [Scope3PcmtItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3pcmtitem.htm)
- [Scope3PcmtSummary](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_scope3pcmtsummary.htm)
- [StnryAssetCrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetcrbnftprnt.htm)
- [StnryAssetCrbnFtprntItm](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetcrbnftprntitm.htm)
- [StnryAssetEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetenrgyuse.htm)
- [StnryAssetEnvrSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_stnryassetenvrsrc.htm)
- [RebateClaim](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_rebateclaim.htm)
- [VehicleAssetCrbnFtprnt](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetcrbnftprnt.htm)
- [VehicleAssetEmssnSrc](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetemssnsrc.htm)
- [VehicleAssetEnrgyUse](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_vehicleassetenrgyuse.htm)
- [WasteFootprint](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprint.htm)
- [WasteFootprintItem](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wastefootprintitem.htm)
- [WstDispoEmssnFctrSet](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrset.htm)
- [WstDispoEmssnFctrSetItm](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/sforce_api_objects_wstdispoemssnfctrsetitm.htm)
- [StnryAssetEnrgyUseCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_bldgenrgyintensitycnfg.htm)
- [VehAssetEnrgyUseCnfg](https://developer.salesforce.com/docs/atlas.en-us.sustainability_cloud_dev_guide.meta/sustainability_cloud_dev_guide/tooling_api_objects_stnryassetenrgyusecnfg.htm)
- Mortgage loan applicant and application objects. See [Mortgage Lending Objects Supported by Out-of-the-Box Components and Pages in Experience Builder Templates](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_mort_community_supported_objects.htm) in the _Financial Services Cloud Administrator Guide_.
- [Vehicle](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicle.htm)
- [VehicleDefinition](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicledefinition.htm)
- [Visit](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_visit.htm)
