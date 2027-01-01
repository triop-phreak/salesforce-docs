---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f674bf0ec1bcbaca1e5bd78ee489344e93345fca9bd9dc016a7b53fdfbacfa8a
title: LoadConfiguration Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_loadconfiguration_interface_654965.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_loadconfiguration_interface_654965.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8d96c1407ac950604082c94024c2bd109b07c8bb761eef43f87b5aa2d3d8fac
description: Loads the configuration for VersionAwareCatalogService, defined in Version Aware Object Relationship metadata (VersionAwareObjectRelationship__mdt).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# LoadConfiguration Interface

Loads the configuration for VersionAwareCatalogService, defined in Version Aware Object Relationship metadata (VersionAwareObjectRelationship\_\_mdt).

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
public Boolean invokeMethod(String methodName, Map<String, Object> inputs, Map<String, Object> outputs, Map<String, Object> options)
```

## Default Implementation

VersionAwareCatalogConfigLoader Class

## Other Implementations

None

## Usage

This interface is triggered when Vlocity Order Management invokes the getSubGraph method for VersionAwareCatalogService.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d261569e78">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d261569e84">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d261569e78 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d261569e84 ">
              <p style="margin-bottom:0;">Loads the configuration for VersionAwareCatalogService, defined in
                Version Aware Object Relationship metadata
                (VersionAwareObjectRelationship__mdt).</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Implementation

This example loads the version-aware catalog configuration.

```
global class SampleVersionAwareCatalogConfigLoader implements vlocity_cmt.VlocityOpenInterface {
  public Boolean invokeMethod(String methodName,
    Map < String, Object > inputs,
    Map < String, Object > outputs,
    Map < String, Object > options) {
    if (String.isNotBlank(methodName)) {
      switch on methodName {
        when 'loadConfig' {
          Map < String, Map < String, IVersionAwareCatalogRelationship >> relationshipMap = new Map < String, Map < String, IVersionAwareCatalogRelationship >> ();
          String nsp = ApplicationUtilities.getNamespacePrefix();
          List < Map < String, String >> versionAwareObjectRelationshipList = new List < Map < String, String >> {
            new Map < String,
            String > {
              nsp + 'DestinationObject__c' => 'Product2',
              nsp + 'InterfaceKey__c' => 'offerProducts',
              nsp + 'RelationshipName__c' => 'ProductSpecOffers__r',
              nsp + 'RelationshipType__c' => 'One to Many',
              nsp + 'SourceObject__c' => 'Product2'
            },
            new Map < String,
            String > {
              nsp + 'DestinationObject__c' => 'Product2',
              nsp + 'InterfaceKey__c' => 'Children',
              nsp + 'RelationshipName__c' => 'Datastore__c',
              nsp + 'RelationshipType__c' => 'Child Products from Datastore',
              nsp + 'SourceObject__c' => 'Product2',
              nsp + 'VersionFilter__c' => 'EffectiveStartDateTime__c = null AND EffectiveStartDateTime__c >= 2020-08-15 06:00:00.000Z'
            },
            new Map < String,
            String > {
              nsp + 'DestinationObject__c' => 'Product2',
              nsp + 'InterfaceKey__c' => 'Product2',
              nsp + 'RelationshipName__c' => 'Product2',
              nsp + 'RelationshipType__c' => 'Many to One',
              nsp + 'SourceObject__c' => 'OrderItem'
            },
            new Map < String,
            String > {
              nsp + 'DestinationIdKey__c' => 'ChildProductId__c',
              nsp + 'DestinationObject__c' => 'Product2',
              nsp + 'InterfaceKey__c' => 'childrenProducts',
              nsp + 'JunctionObject__c' => 'ProductChildItem__c',
              nsp + 'RelationshipType__c' => 'Many to Many',
              nsp + 'SourceIdKey__c' => 'ParentProductId__c',
              nsp + 'SourceObject__c' => 'Product2'
            }
          };
          for (Map < String, String > verObj: versionAwareObjectRelationshipList) {
            if (verObj.get(nsp + 'RelationshipType__c') == 'One to Many') {
              if (!relationshipMap.containsKey(verObj.get(nsp + 'SourceObject__c'))) {
                relationshipMap.put(verObj.get(nsp + 'SourceObject__c'), new Map < String, IVersionAwareCatalogRelationship > {
                  verObj.get(nsp + 'InterfaceKey__c') => (IVersionAwareCatalogRelationship)
                  new OneToManyRelationship(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c'))
                });
              } else {
                if (!relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).containsKey(verObj.get(nsp + 'InterfaceKey__c'))) {
                  relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).put(verObj.get(nsp + 'InterfaceKey__c'), (IVersionAwareCatalogRelationship) new OneToManyRelationship(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c')));
                }
              }
            } else if (verObj.get(nsp + 'RelationshipType__c') == 'Many to One') {
              if (!relationshipMap.containsKey(verObj.get(nsp + 'SourceObject__c'))) {
                relationshipMap.put(verObj.get(nsp + 'SourceObject__c'), new Map < String, IVersionAwareCatalogRelationship > {
                  verObj.get(nsp + 'InterfaceKey__c') => (IVersionAwareCatalogRelationship)
                  new ManyToOneRelationship(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c'))
                });
              } else {
                if (!relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).containsKey(verObj.get(nsp + 'InterfaceKey__c'))) {
                  relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).put(verObj.get(nsp + 'InterfaceKey__c'), (IVersionAwareCatalogRelationship) new ManyToOneRelationship(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c')));
                }
              }
            } else if (verObj.get(nsp + 'RelationshipType__c') == 'Many to Many') {
              if (!relationshipMap.containsKey(verObj.get(nsp + 'SourceObject__c'))) {
                relationshipMap.put(verObj.get(nsp + 'SourceObject__c'), new Map < String, IVersionAwareCatalogRelationship > {
                  verObj.get(nsp + 'InterfaceKey__c') => (IVersionAwareCatalogRelationship)
                  new ManyToManyRelationship(verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'DestinationObject__c'), verObj.get(nsp + 'JunctionObject__c'), verObj.get(nsp + 'SourceIdKey__c'), verObj.get(nsp + 'DestinationIdKey__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c'))
                });
              } else {
                if (!relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).containsKey(verObj.get(nsp + 'InterfaceKey__c'))) {
                  relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).put(verObj.get(nsp + 'DestinationObject__c'), (IVersionAwareCatalogRelationship) new ManyToManyRelationship(verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'DestinationObject__c'), verObj.get(nsp + 'JunctionObject__c'), verObj.get(nsp + 'SourceIdKey__c'), verObj.get(nsp + 'DestinationIdKey__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c')));
                }
              }
            } else if (verObj.get(nsp + 'RelationshipType__c') == 'Child Products from Datastore') {
              if (!relationshipMap.containsKey(verObj.get(nsp + 'SourceObject__c'))) {
                relationshipMap.put(verObj.get(nsp + 'SourceObject__c'), new Map < String, IVersionAwareCatalogRelationship > {
                  verObj.get(nsp + 'InterfaceKey__c') => (IVersionAwareCatalogRelationship)
                  new ChildProductFromDataStore(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c'))
                });
              } else {
                if (!relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).containsKey(verObj.get(nsp + 'InterfaceKey__c'))) {
                  relationshipMap.get(verObj.get(nsp + 'SourceObject__c')).put(verObj.get(nsp + 'InterfaceKey__c'), (IVersionAwareCatalogRelationship) new ChildProductFromDataStore(verObj.get(nsp + 'RelationshipName__c'), verObj.get(nsp + 'SourceObject__c'), verObj.get(nsp + 'InterfaceKey__c'), verObj.get(nsp + 'VersionFilter__c')));
                }
              }
            }

          }
          outputs.put('relationshipMap', relationshipMap);
        }
      }
      return true;
    }
    return false;
  }
}
```