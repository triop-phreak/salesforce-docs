---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e2164de0c7fe356dcdadb6ee74d6f661e55cac5f8521a2482807a91e63d369e
title: Component Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-apexpages/component/apex-pages-dynamic-components.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-dynamic-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c87de329a20b9d8aaed3b6b1c810b8078d80873f459626fe8f71df5ace5425b
products:
  - Salesforce Platform
---

# Component Class

Represents a dynamic Visualforce component in Apex.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Dynamic Component Properties

The following are properties for `Component`.

-   **[childComponents](#childcomponents)**  


    Returns a reference to the child components for the component.

-   **[expressions](#expressions)**  


    Sets the content of an attribute using the expression language notation. The notation for this is `expressions`._`name_of_attribute`_.

-   **[facets](#facets)**  


    Sets the content of a facet to a dynamic component. The notation is `facet`._`name_of_facet`_.


### childComponents

Returns a reference to the child components for the component.

#### Signature

`public List <ApexPages.Component> childComponents {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[ApexPages.Component](#component-class)>

#### Example


```apex
Component.Apex.PageBlock pageBlk = new Component.Apex.PageBlock();

Component.Apex.PageBlockSection pageBlkSection = new Component.Apex.PageBlockSection(title='dummy header');

pageBlk.childComponents.add(pageBlkSection);

```

### expressions

Sets the content of an attribute using the expression language notation. The notation for this is `expressions`._`name_of_attribute`_.

#### Signature

`public String expressions {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example


```apex
Component.Apex.InputField inpFld = new 
Component.Apex.InputField();
inpField.expressions.value = '{!Account.Name}';
inpField.expressions.id = '{!$User.FirstName}';

```

### facets

Sets the content of a facet to a dynamic component. The notation is `facet`._`name_of_facet`_.

#### Signature

`public String facets {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

**note:** This property is only accessible by components that support facets.

#### Example


```apex
Component.Apex.DataTable myDT = new 
Component.Apex.DataTable();
Component.Apex.OutputText footer = new 
Component.Apex.OutputText(value='Footer Copyright');
myDT.facets.footer = footer;
```

