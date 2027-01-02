---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dcecaf1fc45d7bc2b31012eb04f5e8e5db16c08ced08f82f43c526c974a9bed
title: ComplianceControlLog Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/compliancecontrollog/apex-class-compliancemgmt-compliancecontrollog.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-compliancemgmt-compliancecontrollog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8586bac3b84083f6b7cf4e94a77688a8eadb003f36465a4b90e6ca726f28cb3
products:
  - Industry Solutions
---

# ComplianceControlLog Class

Represents a map of business context and evidence that's logged to evaluate compliance for the control.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Example



```apex
@VisibleApiVersion(minApiVersion='256')
global class ComplianceControlLog {
   Map<String,String> businessContextEvidenceMap; // Map of attributes and their values that must be logged for compliance coverage.

   global ComplianceControlLog() {
       this.businessContextEvidenceMap = new Map<String,String>();
   }

   global void addLog(String attrName, String attrValue) {
       this.businessContextEvidenceMap.put(attrName, attrValue);
   }

   global Map<String,String> getBusinessContextEvidenceMap() {
       return this.businessContextEvidenceMap;
   }

}

```

- **[ComplianceControlLog Methods](#compliancecontrollog-methods)**

  Learn more about the methods available with the `ComplianceControlLog` class.

## ComplianceControlLog Methods

Learn more about the methods available with the `ComplianceControlLog` class.

The `ComplianceControlLog` class includes these methods.

- **[addLog(attributeName, attributeValue)](#addlogattributename-attributevalue)**

  Add a log entry with a name and value. Maximum number of log entries is 25.

- **[getBusinessContextEvidenceMap()](#getbusinesscontextevidencemap)**

  Gets the business context and evidence map.

### `addLog(attributeName, attributeValue)`

Add a log entry with a name and value. Maximum number of log entries is 25.

#### Signature

`public void addLog(String attributeName, String attributeValue)`


#### Parameters

- _attributeName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Name of the log entry. The maximum size is 100 characters.

- _attributeValue_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Value of the log entry. The maximum size is 1024 characters.

#### Return Value

Type: void

### `getBusinessContextEvidenceMap()`

Gets the business context and evidence map.

#### Signature

`public Map<String,String> getBusinessContextEvidenceMap()`


#### Return Value

Type: Map\<String,String>

Map of attributes and their values that must be logged for compliance coverage.
