---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11d3962594095549816fbfc570c9f2d6e6222407bf985df382d7f79b20e6428e
title: apex:selectOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-selectoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-selectoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dce4f173bb9be0dc1d38b15d72076939f553c0e11d2e139f82a24da99aabc03a
products:
  - Salesforce Platform
---

# apex:selectOptions

A collection of possible values for an `<apex:selectCheckBoxes>`, `<apex:selectRadio>`, or `<apex:selectList>` component. An `<apex:selectOptions>` component must be a child of one of those components. It must also be bound to a collection of selectOption objects in a custom Visualforce controller.

Use this component to get user input for a controller method that does not correspond to a field on an sObject. Only `<apex:inputField>` and `<apex:outputField>` can be used with sObject fields.

This component supports [HTML pass-through attributes](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_html_features_pass_through_attributes.htm) using the "html-" prefix. Pass-through attributes are attached to the generated `<input>` tag for components within an `<apex:selectCheckboxes>` or `<apex:selectRadio>` parent component, or the generated `<option>` tag for components within an `<apex:selectList>` parent component.

## Example

```apex
<!-- Page: -->
<apex:page controller="sampleCon">
    <apex:form>
        <apex:selectCheckboxes value="{!countries}" title="Choose a country">
            <apex:selectOptions value="{!items}"/>
        </apex:selectCheckboxes><br/>
        <apex:commandButton value="Test" action="{!test}" rerender="out" status="status"/>
    </apex:form>
    <apex:outputPanel id="out">
        <apex:actionstatus id="status" startText="testing...">
            <apex:facet name="stop">
                <apex:outputPanel>
                    <p>You have selected:</p>
                    <apex:dataList value="{!countries}" var="c">a:{!c}</apex:dataList>
                </apex:outputPanel>
            </apex:facet>
        </apex:actionstatus>
    </apex:outputPanel>
</apex:page>
  			
/*** Controller: ***/
public class sampleCon {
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

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the selectOptions component to be referenced by other components in the page.| |10.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |10.0|global|
|`value`|Object|A merge field that references the controller class collection variable of type SelectOption that is associated with this selectOptions component. For example, if the name of the associated variable in the controller class is mySetOfOptions, use value="{!mySetOfOptions}" to reference the variable.|Yes|10.0|global|

**See Also**  


-   [apex:selectList](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-selectlist.md)
-   [apex:selectCheckboxes](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-selectcheckboxes.md)
-   [apex:selectRadio](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-selectradio.md)

