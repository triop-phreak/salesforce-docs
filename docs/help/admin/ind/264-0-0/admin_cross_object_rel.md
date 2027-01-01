---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 658783752dd20e8410cb10a48981a1b3a9ef5a7dfa62dba07a6464cc0d01d5d9
title: Customize Patient or Member Lists (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_cross_object_rel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_cross_object_rel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ba6fa7a3b96587474b6f21ee3750b4b6071af527f976f1c8ccd13faac45de1
description: Cross-object relationships control which objects and fields appear in the filter selection options when creating patient or member lists.
products:
  - Health
release: "264"
---
# Customize Patient or Member Lists (Managed Package Feature)

Cross-object relationships control which objects and fields appear in the filter selection options when creating patient or member lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Health Cloud delivers a basic set of filters that you can use when you define a list. To add other custom records to the list filter options, create relationships that link records with each other. When your users view records, they can also see related data. You can define different types of relationships by creating custom relationship fields between objects.

Before creating relationships, determine which fields you want to expose in the filter and which object exposes those fields. Relationships between objects in Health Cloud determine sharing, required fields in page layouts, and which fields are available when you create a patient or member list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Account object must be one of the two objects in your cross-object relationship.

To add a custom object to the list filter criteria, create a cross-object relationship.

1. From the App Launcher, find and select the Cross Object Relationships tab, and click **New**.
2. Specify the details of the relationship:
    
     
    | Field | Description |
    | --- | --- |
    | Cross Object Relationship Name | Name that describes the relationship. |
    | From Object | Name of the parent object. This field is a required field, and in Health Cloud the object must be Accounts. |
    | To Object | Name of the child object to include as an option in list filter criteria. |
    | Relationship | Optionally, the name of the custom relationship. |
    | Reverse Relationship | Optionally, the name of the object that is the originating or “from” object. |
3. Save your changes.

The following table shows some of the cross-object relationships that are pre-configured with Health Cloud. You can use this table as a reference to create other cross-object relationships and make more records and fields available when creating lists.

  
| Cross Object Relationship Name | From Object | To Object |
| --- | --- | --- |
| AccountToCondition | Account | HealthCondition |
| AccountToContact | Account | Contact |
| AccountToEhrMedicationPrescriptions | Account | MedicationRequest |
| AccountToEncounter | Account | ClinicalEncounter |
| AccountToObservation | Account | CareObservation |