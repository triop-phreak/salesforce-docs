---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6878437eba4e577689a871cd17677f9477d13e4f9c7a2b155bc3d84d15001bd9
title: ProviderSampleLimitTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/metadata-types/meta-providersamplelimittemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/meta-providersamplelimittemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cadfb84dac393a44af4bb66b30739c395371cc7a5018e3c4eb6bc008b7eaeac
products:
  - Life Sciences
---

# ProviderSampleLimitTemplate

Represents a template used to define sample limit rules for providers.

## Version

ProviderSampleLimitTemplate components are available in API version 66.0 and later.

## Fields

### discrepancyAlertType

-   **Description**: Specifies whether discrepancies trigger an error or a warning.

### isActive

-   **Description**: Indicates whether the sample limit template is currently active.

### isAdvanced

-   **Description**: Indicates whether advanced rule logic is enabled for this template.

### isCloned

-   **Description**: Indicates whether this template was created by cloning another template.

### isLawBased

-   **Description**: Indicates whether the template enforces law-based sample limit rules.

### label

-   **Description**: Specifies the display name of the sample limit template.

### priorityNumber

-   **Description**: Defines the priority order in which this template is evaluated.

### ruleCondition

-   **Description**: Defines the condition that determines when the rule is applied.

### ruleExpression

-   **Description**: Specifies the expression used to evaluate the sample limit rule.

## Declarative Metadata Sample Definition

The following is an example of a ProviderSampleLimitTemplate component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<ProviderSampleLimitTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>SampleLimitTemplate_Standard</fullName>
    <label>Standard Sample Limit Template</label>
    <isActive>true</isActive>
    <isAdvanced>false</isAdvanced>
    <isCloned>false</isCloned>
    <isLawBased>true</isLawBased>
    <priorityNumber>1</priorityNumber>
    <discrepancyAlertType>Warning</discrepancyAlertType>
    <ruleCondition>Account.Type = 'Provider'</ruleCondition>
    <ruleExpression>SampleQuantity &lt;= 100</ruleExpression>
</ProviderSampleLimitTemplate>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SampleLimitTemplate_Standard</members>
        <name>ProviderSampleLimitTemplate</name>
    </types>
    <version>66.0</version>
</Package>
```

