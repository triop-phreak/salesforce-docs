---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e7a97d1fd6d6026acbc96746423e6769e333f9aeb0afd9f308077a3f8b181d0
title: ContextDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-contextdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contextdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cdeef37e9cab309b9d046a10e1a81ea034c0e5bf69ba79b3533bd5fc28903ba
products:
  - Salesforce Platform
---

# ContextDefinition

Represents the details of a context definition that describe the relationship between the node structures within a context.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ContextDefinition components have the suffix `.contextDefinition` and are stored in the `contextDefinitions` folder.

## Version

Introduced in API version 59.0.

## Special Access Rules

Enable the organization preference ContextDefinitionsEnabled to access the ContextDefinition metadata type.

## Fields

### canBeReferenceDefinition

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether the context definition can be referred by other context definitions (`true`) or not (`false`).

### clonedFrom

- **Type:** string
- **Required:** No
- **Description:** The name of the context definition that's used to clone the current context definition.

### contextDefinitionReferences

- **Type:** [ContextDefinitionReference[]](#contextdefinitionreference-type)
- **Required:** No
- **Description:** References of the context definition.

### contextDefinitionVersions

- **Type:** [ContextDefinitionVersion[]](#contextdefinitionversion-type)
- **Required:** No
- **Description:** Version of the context definition.

### contextTtl

- **Type:** int
- **Required:** No
- **Description:** Duration to persist the data, which is loaded in the run-time context instances created by this context definition, in the cache.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the context definition.

### displayName

- **Type:** string
- **Required:** No

### hasSystemTags

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether the context definition has system tags (`true`) or not (`false`).

### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context definition that's used to derive the current context definition.

### inheritedFromVersion

- **Type:** string
- **Required:** No
- **Description:** Version number of the parent definition that's used to derive the current context definition.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Auto-generated value that doesn’t impact the behavior of the metadata type.

### isTransformationEnabled

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

User-friendly name for the context definition, which is defined when the context definition is created.

### releaseVersion

- **Type:** string
- **Required:** No

### title

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the context definition.

## ContextAttrHydrationDetail Type

Represents the SOQL (database) queries that fetch data for a chosen attribute from the input schema.

### Fields

#### contextAttrHydrationDetails

- **Type:** [ContextAttrHydrationDetail[]](#contextattrhydrationdetail-type)
- **Required:** No
- **Description:** Details of the query that fetches the data for the specific query attribute.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context attribute hydration detail that's used to derive the current context attribute hydration detail.

#### objectName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the object used for the attribute hydration detail.

#### queryAttribute

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The SOQL query that is the source of the hydration.

## ContextAttribute Type

Represents details of an attribute used to describe a context node. Each node can have one or many associated attributes.

### Fields

#### contextTags

- **Type:** [ContextTag[]](#contexttag-type)
- **Required:** No
- **Description:** Shortened name of the attribute or node.

#### customMappingAllowed

- **Type:** boolean
- **Required:** No

#### dataType

- **Type:** ContextAttributeDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Type of data that's stored in the context attribute.
- **Possible values:**
  - **boolean**
  - **currency**
  - **date**
  - **datetime**
  - **number**
  - **percent**
  - **picklist**
  - **reference**
  - **string**
  - **selfreference** — Available in API version 63.0 and later.

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the context attribute.

#### displayName

- **Type:** string
- **Required:** No
- **Description:** Display name of the context attribute.

#### domainSet

- **Type:** string
- **Required:** No
- **Description:** List of node references to show the parent-child relationship between the nodes in a definition.

#### fieldType

- **Type:** ContextAttributeFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

List of node references to depict the parent-child relation between the nodes in a definition.
- **Possible values:**
  - **aggregate**
  - **input**
  - **inputoutput**
  - **output**

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent attribute that's used to derive the current attribute.

#### key

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the attribute is a key attribute in the node (`true`) or not (`false`).

#### localizationDisabled

- **Type:** boolean
- **Required:** No

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the context attribute.

#### transient

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates if an attribute is skipped in context persistence (`true`) or not (`false`).

#### value

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the attribute identifies as a value in a node (`true`) or not (`false`).

## ContextAttributeMapping Type

Represents the relationship between the attributes defined in the context and the values in the related objects.

### Fields

#### contextAttrHydrationDetails

- **Type:** [ContextAttrHydrationDetail[]](#contextattrhydrationdetail-type)
- **Required:** No
- **Description:** Details of the SOQL (database) queries that fetch data for a chosen attribute from the input schema.

#### contextAttribute

- **Type:** string
- **Required:** No
- **Description:** Context attribute record associated with the context attribute mapping.

#### contextInputAttributeName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the input attribute.

#### ctxAttrHydrationCtxs

- **Type:** [CtxAttrHydrationCtx[]](#ctxattrhydrationctx-type)
- **Required:** No
- **Description:** Query that fetches data for a chosen attribute from the input schema for context-to-context mapping.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context attribute mapping that's used to derive the current context attribute mapping.

## ContextDefinitionFilter Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### filterApiName

- **Type:** string
- **Required:** Yes

#### filterName

- **Type:** string
- **Required:** No

#### filtersPerNode

- **Type:** string
- **Required:** Yes

#### inheritedFrom

- **Type:** string
- **Required:** No

## ContextDefinitionReference Type

Represents details about the context definition reference.

### Fields

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** ID of the parent context definition reference that's used to derive the current context definition reference.

#### referenceContextDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required.

ID or name of the referred context definition.

## ContextDefinitionTfrm Type

### Fields

#### inheritedFrom

- **Type:** string
- **Required:** No

#### sourceTransformation

- **Type:** string
- **Required:** Yes

#### type

- **Type:** ContextTfrmSourceType (enumeration of type string)
- **Required:** Yes

## ContextDefinitionVersion Type

Represents details about the context definition version. Only one version can be active at a time.

### Fields

#### contextDefinitionFilters

- **Type:** [ContextDefinitionFilter[]](#contextdefinitionfilter-type)
- **Required:** No

#### contextDefinitionTfrms

- **Type:** [ContextDefinitionTfrm[]](#contextdefinitiontfrm-type)
- **Required:** No

#### contextMappings

- **Type:** [ContextMapping[]](#contextmapping-type)
- **Required:** No
- **Description:** Mapping of attributes and nodes to related objects.

#### contextNodes

- **Type:** [ContextNode[]](#contextnode-type)
- **Required:** No
- **Description:** Details of the structure of the nodes within the context.

#### endDate

- **Type:** string
- **Required:** No
- **Description:** Date and time when the context definition version becomes inactive.

#### externalServiceRegistrationId

- **Type:** string
- **Required:** No

#### inheritedApexVersion

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the context definition version is active (`true`) or not (`false`).

#### startDate

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Date and time when the context definition version becomes active.

#### versionNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

Version number of the context definition.

## ContextMapping Type

Represents the mapping of attributes and nodes to related objects.

### Fields

#### contextMappingIntents

- **Type:** [ContextMappingIntent[]](#contextmappingintent-type)
- **Required:** No
- **Description:** Purpose associated to a context mapping.

#### contextNodeMappings

- **Type:** [ContextNodeMapping[]](#contextnodemapping-type)
- **Required:** No
- **Description:** Mapping of the node in the context and values in the input schema.

#### default

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the mapping for a context definition version is default (`true`) or not (`false`).

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the context mapping.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent mapping that's used to derive the current mapping.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the context mapping.

## ContextMappingIntent Type

Represents the purpose associated to a context mapping.

### Fields

#### mappingIntent

- **Type:** ContextMappingIntentType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Specifies the purpose that's used to identify the type of context mapping required.
- **Possible values:**
  - **hydration**
  - **association**
  - **persistence**
  - **translation**

## ContextNode Type

Represents details of the structure of the nodes within the context. Each node can have other nodes related to them and attributes to describe the object. You can also define a hierarchy for the nodes.

### Fields

#### canonicalNode

- **Type:** string
- **Required:** No
- **Description:** Canonical node that's associated with the context node.

#### contextAttributes

- **Type:** [ContextAttribute[]](#contextattribute-type)
- **Required:** No
- **Description:** Details of the attribute used to describe the context node.

#### contextNodeAttrDictionaries

- **Type:** [ContextNodeAttrDictionary[]](#contextnodeattrdictionary-type)
- **Required:** No
- **Description:** Facilitates relationships between context node and context dictionary. Additionally, it records the relationship between context node and context dictionary.

#### contextTags

- **Type:** [ContextTag[]](#contexttag-type)
- **Required:** No
- **Description:** Unique identifier of the attribute or node.

#### customMappingAllowed

- **Type:** boolean
- **Required:** No

#### displayName

- **Type:** string
- **Required:** No
- **Description:** Display name of the context node.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context node that's used to derive the current context node.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the context node.

#### transposable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the data in the Context Node record can be converted to field names (`true`) or not (`false`).

## ContextNodeAttrDictionary Type

Represents the relationship between a context node and the context attribute dictionary.

### Fields

#### contextAttrDictIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Developer name of the context attribute dictionary.

#### contextNodeTagPrefix

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Tag prefix of the context node that's used to create the unique identifier of the parent context node.

## ContextNodeMapping Type

Represents the relationship between the node in the context and values in the input schema.

### Fields

#### contextAttributeMappings

- **Type:** [ContextAttributeMapping[]](#contextattributemapping-type)
- **Required:** No
- **Description:** Mapping of the attribute defined in the context and the values in the related objects.

#### contextNode

- **Type:** string
- **Required:** No
- **Description:** Context node record associated with the context node mapping.

#### contextNodeAttrDictionaries

- **Type:** [ContextNodeAttrDictionary[]](#contextnodeattrdictionary-type)
- **Required:** No
- **Description:** Facilitates relationships between context node mapping and context dictionary. Additionally, it records the relationship between context node and context dictionary.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context node mapping that's used to derive the current context node mapping.

#### mappedContextDefinition

- **Type:** string
- **Required:** No
- **Description:** API name of the context definition for existing context-to-context mappings.

#### object

- **Type:** string
- **Required:** No
- **Description:** Name of the object used for the mapping.

## ContextTag Type

Represents a unique identifier of an attribute or node instead of a fully qualified tag structure name.

### Fields

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context tag that's used to derive the current context tag.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the context tag.

## CtxAttrHydrationCtx Type

Represents the queries that fetch data for a chosen attribute from the input schema for context-to-context mapping.

### Fields

#### contextQueryAttribute

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Attribute in context definition that's the source of context hydration.

#### inheritedFrom

- **Type:** string
- **Required:** No
- **Description:** Name of the parent context attribute hydration detail that's used to derive the current context attribute.

## Declarative Metadata Sample Definition

The following is an example of a ContextDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ContextDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Test</fullName>
    <contextDefinitionVersions>
        <contextMappings>
            <contextNodeMappings>
                <contextNodeAttrDictionaries>
                    <contextAttrDictIdentifier>Context Attribute Dictionary Name</contextAttrDictIdentifier>
                    <contextNodeTagPrefix>Context Node Tag Prefix</contextNodeTagPrefix>
                </contextNodeAttrDictionaries>
                <contextAttributeMappings>
                    <contextAttrHydrationDetails>
                        <objectName>CustomAccount__c</objectName>
                        <queryAttribute>Name</queryAttribute>
                        <inheritedFrom>StandardDefinition/version/CustomAccountMapping/Praneeth/AccountName/hydrationInfo-1</inheritedFrom>
                    </contextAttrHydrationDetails>
                    <ctxAttrHydrationCtxs>
                        <contextQueryAttribute>StandardDefinition</contextQueryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/AccountName/ctxToCtxhydrationInfo-1</inheritedFrom>
                    </ctxAttrHydrationCtxs>
                    <contextAttribute>AccountName</contextAttribute>
                    <contextInputAttributeName>AccountName</contextInputAttributeName>
                    <inheritedFrom>StandardDefinition/version/CustomAccountMapping/Praneeth/AccountName</inheritedFrom>
                </contextAttributeMappings>
                <contextAttributeMappings>
                    <contextAttrHydrationDetails>
                        <objectName>CustomAccount__c</objectName>
                        <queryAttribute>CustomAccountName__c</queryAttribute>
                        <inheritedFrom>StandardDefinition/version/CustomAccountMapping/Praneeth/CustomAccountName/hydrationInfo-1</inheritedFrom>
                    </contextAttrHydrationDetails>
                    <ctxAttrHydrationCtxs>
                        <contextQueryAttribute>StandardDefinition</contextQueryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/AccountName/ctxToCtxhydrationInfo-1</inheritedFrom>
                    </ctxAttrHydrationCtxs>
                    <contextAttribute>CustomAccountName</contextAttribute>
                    <contextInputAttributeName>CustomAccountName</contextInputAttributeName>
                    <inheritedFrom>StandardDefinition/version/CustomAccountMapping/Praneeth/CustomAccountName</inheritedFrom>
                </contextAttributeMappings>
                <contextNode>Praneeth</contextNode>
                <object>CustomAccount__c</object>
                <inheritedFrom>StandardDefinition/version/CustomAccountMapping/Praneeth</inheritedFrom>
                <mappedContextDefinition>CustomContextDefinition</mappedContextDefinition>
            </contextNodeMappings>
            <contextMappingIntents>
                <mappingIntent>hydration</mappingIntent>
            </contextMappingIntents>
            <default>true</default>
            <title>CustomAccountMapping</title>
            <inheritedFrom>StandardDefinition/version/CustomAccountMapping</inheritedFrom>
        </contextMappings>
        <contextMappings>
            <contextNodeMappings>
                <contextNodeAttrDictionaries>
                    <contextAttrDictIdentifier>Context Attribute Dictionary Name</contextAttrDictIdentifier>
                    <contextNodeTagPrefix>Context Node Tag Prefix</contextNodeTagPrefix>
                </contextNodeAttrDictionaries>
                <contextAttributeMappings>
                    <contextAttrHydrationDetails>
                        <objectName>Account</objectName>
                        <queryAttribute>Name</queryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/CustomAccountName/AccountName/hydrationInfo-1</inheritedFrom>
                    </contextAttrHydrationDetails>
                    <ctxAttrHydrationCtxs>
                        <contextQueryAttribute>StandardDefinition</contextQueryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/AccountName/ctxToCtxhydrationInfo-1</inheritedFrom>
                    </ctxAttrHydrationCtxs>
                    <contextAttribute>AccountName</contextAttribute>
                    <contextInputAttributeName>AccountName</contextInputAttributeName>
                    <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/CustomAccountName/AccountName</inheritedFrom>
                </contextAttributeMappings>
                <contextAttributeMappings>
                    <contextAttrHydrationDetails>
                        <objectName>Account</objectName>
                        <queryAttribute>CustomAccountName__c</queryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/CustomAccountName/hydrationInfo-1</inheritedFrom>
                    </contextAttrHydrationDetails>
                    <ctxAttrHydrationCtxs>
                        <contextQueryAttribute>StandardDefinition</contextQueryAttribute>
                        <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/AccountName/ctxToCtxhydrationInfo-1</inheritedFrom>
                    </ctxAttrHydrationCtxs>
                    <contextAttribute>CustomAccountName</contextAttribute>
                    <contextInputAttributeName>CustomAccountName</contextInputAttributeName>
                    <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth/CustomAccountName</inheritedFrom>
                </contextAttributeMappings>
                <contextNode>Praneeth</contextNode>
                <object>Account</object>
                <inheritedFrom>StandardDefinition/version/AccountMapping/Praneeth</inheritedFrom>
                <mappedContextDefinition>CustomContextDefinition</mappedContextDefinition>
            </contextNodeMappings>
             <contextMappingIntents>
                <mappingIntent>persistence</mappingIntent>
             </contextMappingIntents>
            <description>Account Mapping</description>
            <default>false</default>
            <title>AccountMapping</title>
            <inheritedFrom>StandardDefinition/version/AccountMapping</inheritedFrom>
        </contextMappings>
        <contextNodes>
            <contextNodeAttrDictionaries>
                <contextAttrDictIdentifier>Context Attribute Dictionary Name</contextAttrDictIdentifier>
                <contextNodeTagPrefix>Context Node Tag Prefix</contextNodeTagPrefix>
            </contextNodeAttrDictionaries>
            <contextAttributes>
                <contextTags>
                    <title>AccountName</title>
                    <inheritedFrom>StandardDefinition/version/Praneeth/AccountName/AccountName</inheritedFrom>
                </contextTags>
                <dataType>string</dataType>
                <fieldType>inputoutput</fieldType>
                <key>false</key>
                <title>AccountName</title>
                <displayName>AccountName</displayName>
                <description>Test Description</description>
                <value>false</value>
                <inheritedFrom>StandardDefinition/version/Praneeth/AccountName</inheritedFrom>
            </contextAttributes>
            <contextAttributes>
                <dataType>string</dataType>
                <fieldType>inputoutput</fieldType>
                <key>false</key>
                <title>CustomAccountName</title>
                <value>false</value>
                <displayName>CustomAccountName</displayName>
                <description>Test Description</description>
                <inheritedFrom>StandardDefinition/version/Praneeth/CustomAccountName</inheritedFrom>
            </contextAttributes>
            <contextTags>
                <title>Praneeth</title>
                <inheritedFrom>StandardDefinition/version/Praneeth/Praneeth</inheritedFrom>
            </contextTags>
            <title>Praneeth</title>
            <transposable>false</transposable>
            <inheritedFrom>StandardDefinition/version/Praneeth</inheritedFrom>
            <canonicalNode></canonicalNode>
            <displayName>Praneeth</displayName>
        </contextNodes>
        <endDate>2097-05-10 00:00:00</endDate>
        <startDate>2023-05-10 00:00:00</startDate>
        <versionNumber>1</versionNumber>
        <isActive>true</isActive>
    </contextDefinitionVersions>
    <description>Test Description</description>
    <contextTtl>10</contextTtl>
    <inheritedFrom>StandardDefinition</inheritedFrom>
    <inheritedFromVersion>1.0</inheritedFromVersion>
    <clonedFrom>OriginalDefinition</clonedFrom>
    <isProtected>false</isProtected>
    <masterLabel>Test Label</masterLabel>
    <title>TestTitle</title>
    <displayName>TestTitle</displayName>
</ContextDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Test</members>
        <name>ContextDefinition</name>
    </types>
    <types>
        <members>Account.CustomAccountName__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>CustomAccount__c</members>
        <name>CustomObject</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

