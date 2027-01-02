---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8805f93801dc67bbd9718ccc62121a8f87e6930fcedac624233b2c2e67269ebe
title: SelectOption Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/selectoption/apex-pages-selectoption.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-selectoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 015bcc2f8a6e08727697ced7919abc9d1ed5c4e440ebe7a8d21f90ae994b31fe
products:
  - Salesforce Platform
---

# SelectOption Class

A `SelectOption` object specifies one of the possible values for a Visualforce` selectCheckboxes`, `selectList`, or `selectRadio` component.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

`SelectOption` consists of a label that is displayed to the end user, and a value that is returned to the controller if the option is selected. A `SelectOption` can also be displayed in a disabled state, so that a user cannot select it as an option, but can still view it.

## Instantiation

In a custom controller or controller extension, you can instantiate a SelectOption in one of the following ways:

-   
    
    ```apex
    SelectOption option = new SelectOption(value, label, isDisabled);
    ```

    where _value_ is the String that is returned to the controller if the option is selected by a user, _label_ is the String that is displayed to the user as the option choice, and _isDisabled_ is a Boolean that, if true, specifies that the user cannot select the option, but can still view it.

-   
    
    ```apex
    SelectOption option = new SelectOption(value, label);
    ```

    where _value_ is the String that is returned to the controller if the option is selected by a user, and _label_ is the String that is displayed to the user as the option choice. Because a value for _isDisabled_ is not specified, the user can both view and select the option.


## Example

The following example shows how a list of SelectOptions objects can be used to provide possible values for a `selectCheckboxes` component on a Visualforce page. In the following custom controller, the `getItems` method defines and returns the list of possible SelectOption objects:


```apex
public with sharing class sampleCon {

 	String[] countries = new String[]{};

 	public PageReference test() {
 	 	return null;
 	}

 	public List<SelectOption> getItems() {
 	 	List<SelectOption> options = new List<SelectOption>();
 	 	options.add(new SelectOption('US','US'));
 	 	options.add(new SelectOption('CANADA','Canada'));
 	 	options.add(new SelectOption('MEXICO','Mexico'));
 	 	return options;
  	}

 	public String[] getCountries() {
  	 	return countries;
 	}

 	public void setCountries(String[] countries) {
 	 	this.countries = countries;
 	}

}		
```

In the following page markup, the `<apex:selectOptions>` tag uses the `getItems` method from the controller above to retrieve the list of possible values. Because `<apex:selectOptions>` is a child of the `<apex:selectCheckboxes>` tag, the options are displayed as checkboxes:


```visualforce
 <apex:page controller="sampleCon">
 	<apex:form>
 	 	<apex:selectCheckboxes value="{!countries}">
 	 	 	<apex:selectOptions value="{!items}"/>
 	 	</apex:selectCheckboxes><br/>
 	 	<apex:commandButton value="Test" action="{!test}" rerender="out" status="status"/>
 	</apex:form>
 	<apex:outputPanel id="out">
 	 	<apex:actionstatus id="status" startText="testing...">
 	 	 	<apex:facet name="stop">
 	 	 	 	<apex:outputPanel>
 	 	 	 	 	<p>You have selected:</p>
 	 	 	 	 	<apex:dataList value="{!countries}" var="c">{!c}</apex:dataList>
 	 	 	 	</apex:outputPanel>
 	 	 	</apex:facet>
 	 	</apex:actionstatus>
 	</apex:outputPanel>
</apex:page>		
```

-   **[SelectOption Constructors](#selectoption-constructors)**  

-   **[SelectOption Methods](#selectoption-methods)**  


## SelectOption Constructors

The following are constructors for `SelectOption`.

-   **[SelectOption(value, label)](#selectoptionvalue-label)**  


    Creates a new instance of the `SelectOption` class using the specified value and label.

-   **[SelectOption(value, label, isDisabled)](#selectoptionvalue-label-isdisabled)**  


    Creates a new instance of the `SelectOption` class using the specified value, label, and disabled setting.


### SelectOption(value, label)

Creates a new instance of the `SelectOption` class using the specified value and label.

#### Signature

`public SelectOption(String value, String label)`



#### Parameters

-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The string that is returned to the Visualforce controller if the option is selected by a user.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The string that is displayed to the user as the option choice.

### SelectOption(value, label, isDisabled)

Creates a new instance of the `SelectOption` class using the specified value, label, and disabled setting.

#### Signature

`public SelectOption(String value, String label, Boolean isDisabled)`



#### Parameters

-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The string that is returned to the Visualforce controller if the option is selected by a user.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The string that is displayed to the user as the option choice.
-   **_isDisabled_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) If set to true, the option can’t be selected by the user but can still be viewed.

## SelectOption Methods

The following are methods for `SelectOption`. All are instance methods.

-   **[getDisabled()](#getdisabled)**  


    Returns the current value of the SelectOption object's `isDisabled` attribute.

-   **[getEscapeItem()](#getescapeitem)**  


    Returns the current value of the SelectOption object's `itemEscaped` attribute.

-   **[getLabel()](#getlabel)**  


    Returns the option label that is displayed to the user.

-   **[getValue()](#getvalue)**  


    Returns the option value that is returned to the controller if a user selects the option.

-   **[setDisabled(isDisabled)](#setdisabledisdisabled)**  


    Sets the value of the SelectOption object's `isDisabled` attribute.

-   **[setEscapeItem(itemsEscaped)](#setescapeitemitemsescaped)**  


    Sets the value of the SelectOption object's `itemEscaped` attribute.

-   **[setLabel(label)](#setlabellabel)**  


    Sets the value of the option label that is displayed to the user.

-   **[setValue(value)](#setvaluevalue)**  


    Sets the value of the option value that is returned to the controller if a user selects the option.


### getDisabled()

Returns the current value of the SelectOption object's `isDisabled` attribute.

#### Signature

`public Boolean getDisabled()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If `isDisabled` is set to `true`, the user can view the option, but cannot select it. If `isDisabled` is set to `false`, the user can both view and select the option.

### getEscapeItem()

Returns the current value of the SelectOption object's `itemEscaped` attribute.

#### Signature

`public Boolean getEscapeItem()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If `itemEscaped` is set to `true`, sensitive HTML and XML characters are escaped in the HTML output generated by this component. If `itemEscaped` is set to `false`, items are rendered as written.

### getLabel()

Returns the option label that is displayed to the user.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the option value that is returned to the controller if a user selects the option.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### setDisabled(isDisabled)

Sets the value of the SelectOption object's `isDisabled` attribute.

#### Signature

`public Void setDisabled(Boolean isDisabled)`



#### Parameters

-   **_isDisabled_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

#### Usage

If `isDisabled` is set to `true`, the user can view the option, but cannot select it. If `isDisabled` is set to `false`, the user can both view and select the option.

### setEscapeItem(itemsEscaped)

Sets the value of the SelectOption object's `itemEscaped` attribute.

#### Signature

`public Void setEscapeItem(Boolean itemsEscaped)`



#### Parameters

-   **_itemsEscaped_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

#### Usage

If `itemEscaped` is set to `true`, sensitive HTML and XML characters are escaped in the HTML output generated by this component. If `itemEscaped` is set to `false`, items are rendered as written.

### setLabel(label)

Sets the value of the option label that is displayed to the user.

#### Signature

`public Void setLabel(String label)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setValue(value)

Sets the value of the option value that is returned to the controller if a user selects the option.

#### Signature

`public Void setValue(String value)`



#### Parameters

-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

