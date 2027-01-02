---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89a8fc47f309c231e493bd87cfc27f3f0e730d4c77b5831bbbf50623143c66b1
title: DescribeTabSetResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/describetabsetresult/apex-class-schema-describetabsetresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describetabsetresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84309c4b115af069cb15f09d4b446404d1ad63f7d3810ae6b2ac9e567a9c3167
products:
  - Salesforce Platform
---

# DescribeTabSetResult Class

Contains metadata information about a Salesforce Classic standard or custom app available in the Salesforce user interface.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `Schema.describeTabs` method returns a list of `Schema.DescribeTabSetResult` objects that describe Salesforce Classic standard and custom apps.

The methods in the `Schema.DescribeTabSetResult` class can be called using their property counterparts. For each method starting with `get`, you can omit the `get` prefix and the ending parentheses `()` to call the property counterpart. For example, `tabSetResultObj.label` is equivalent to `tabSetResultObj.getLabel()`. Similarly, for each method starting with `is`, omit the `is` prefix and the ending parentheses `()`. For example, `tabSetResultObj.isSelected` is equivalent to `tabSetResultObj.selected`.

## Example

This example shows how to call the `Schema.describeTabs` method to get describe information for all available Salesforce Classic apps. This example iterates through each describe result and gets more metadata information for the Sales app.


```apex
// App we're interested to get more info about
String appName = 'Sales';

// Get tab set describes for each app
List<Schema.DescribeTabSetResult> tabSetDesc = Schema.describeTabs();

// Iterate through each tab set describe for each app and display the info
for(Schema.DescribeTabSetResult tsr : tabSetDesc) {
    // Get more information for the Sales app            
    if (tsr.getLabel() == appName) {
        // Find out if the app is selected
        if (tsr.isSelected()) {
            System.debug('The ' + appName + ' app is selected. ');
        }
        // Get the app's Logo URL and namespace
        String logo = tsr.getLogoUrl();
        System.debug('Logo URL: ' + logo);
        String ns = tsr.getNamespace();
        if (ns == '') {
            System.debug('The ' + appName + ' app has no namespace defined.');
        }
        else {
            System.debug('Namespace: ' + ns);
        }
        // Get the number of tabs
        System.debug('The ' + appName + ' app has ' + tsr.getTabs().size() + ' tabs.');
    }            
}

// Example debug statement output
// DEBUG|The Sales app is selected.
// DEBUG|Logo URL: https://MyDomainName.my.salesforce.com/img/seasonLogos/2014_winter_aloha.png
// DEBUG|The Sales app has no namespace defined.
// DEBUG|The Sales app has 14 tabs.
```

## DescribeTabSetResult Methods

The following are methods for `DescribeTabSetResult`. All are instance methods.

-   **[getDescription()](#getdescription)**  


    Returns the display description for the standard or custom app.

-   **[getLabel()](#getlabel)**  


    Returns the display label for the standard or custom app.

-   **[getLogoUrl()](#getlogourl)**  


    Returns a fully qualified URL to the logo image associated with the standard or custom app.

-   **[getNamespace()](#getnamespace)**  


    Returns the developer namespace prefix of a Salesforce AppExchange managed package.

-   **[getTabs()](#gettabs)**  


    Returns metadata information about the standard or custom app’s displayed tabs.

-   **[isSelected()](#isselected)**  


    Returns `true` if this standard or custom app is the user’s currently selected app in Salesforce Classic. Otherwise, returns `false`.


### getDescription()

Returns the display description for the standard or custom app.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the display label for the standard or custom app.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

The display label changes when tabs are renamed in the Salesforce user interface. See the Salesforce online help for more information.

### getLogoUrl()

Returns a fully qualified URL to the logo image associated with the standard or custom app.

#### Signature

`public String getLogoUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNamespace()

Returns the developer namespace prefix of a Salesforce AppExchange managed package.

#### Signature

`public String getNamespace()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Usage

This namespace prefix corresponds to the namespace prefix of the Developer Edition organization that was enabled to allow publishing a managed package. This method applies to a custom app containing a set of tabs and installed as part of a managed package.

### getTabs()

Returns metadata information about the standard or custom app’s displayed tabs.

#### Signature

`public List<Schema.DescribeTabResult> getTabs()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DescribeTabResult](https://developer.salesforce.com/docs/platform/apex-ref/references/describetabresult/apex-class-schema-describetabresult.md#describetabresult-class)>

### `isSelected()`

Returns `true` if this standard or custom app is the user’s currently selected app in Salesforce Classic. Otherwise, returns `false`.

#### Signature

`public Boolean isSelected()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

