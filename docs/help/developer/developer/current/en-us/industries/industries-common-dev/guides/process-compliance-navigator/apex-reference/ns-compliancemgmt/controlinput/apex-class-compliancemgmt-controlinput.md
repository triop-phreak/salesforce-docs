---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 958b782f72adaa65b052d72634a5e25d3f336f2b9b1fcbd7f97f7efb2f1cefac
title: ControlInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/apex-reference/ns-compliancemgmt/controlinput/apex-class-compliancemgmt-controlinput.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-compliancemgmt-controlinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb1c5b7015420b1974aa4256d7c6398ef489020df08cbeb78be7126b10578e4
products:
  - Industry Solutions
---

# ControlInput Class

Represents a control input that's used in the evaluation of compliance. It includes two main properties: parameterName and parameterType.

## Namespace

[ComplianceMgmt](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-compliancemgmt.md)

## Example



```apex
@VisibleApiVersion(minApiVersion='256')
 global class ControlInput {
    String parameterName; // Name of the parameter
    ControlInputType parameterType; // Type of the parameter

    global ControlInput(String parameterName, ControlInputType parameterType) {
        this.parameterName = parameterName;
        this.parameterType = parameterType;
    }

    public Boolean equals(Object obj) {
        if (obj instanceof ControlInput) {
            ControlInput p = (ControlInput)obj;
            return ((parameterName==p.parameterName) && (parameterType==p.parameterType));
        }
        return false;
    }

    public Integer hashCode() {
        return (31 * parameterName.hashCode()) ^ parameterType.hashCode();
    }
 }

```

- **[ControlInput Constructors](#controlinput-constructors)**

  Learn more about the constructors available with the `ControlInput` class.

## ControlInput Constructors

Learn more about the constructors available with the `ControlInput` class.

The `ControlInput` class includes this constructor.

- **[ControlInput(parameterName, parameterType)](#controlinputparametername-parametertype)**

  Initializes the `ControlInput` object.

### `ControlInput(parameterName, parameterType)`

Initializes the `ControlInput` object.

#### Signature

`public ControlInput(String parameterName, ComplianceMgmt.ControlInputType parameterType)`


#### Parameters

- _parameterName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Name of the business context parameter that’s used to evaluate compliance.

- _parameterType_

  - : Type: [ComplianceMgmt.ControlInputType](https://developer.salesforce.com/docs/industries/industries-common-dev/controlinputtype/apex-enum-compliancemgmt-controlinputtype.md)

    The type of the business context parameter. Only `RecordId` is supported.

