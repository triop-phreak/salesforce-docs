---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d2c141316fe362cbf8b911c47deafd52faadb0260aa14506f262f3d7662ba1f
title: Dynamic References to Schema Details Using $ObjectType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/dynamic-vf/pages-dynamic-vf-globals-objecttype.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-dynamic-vf-globals-objecttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b594b41d5f2e31d24ef9e2fd4f5ebd799f07bba32a471c60512a6a91b097af47
products:
  - Salesforce Platform
---

# Dynamic References to Schema Details Using $ObjectType

The `$ObjectType` global variable provides access to a variety of schema information about the objects in your organization. Use it to reference names, labels, and data types of fields on an object, for example.

`$ObjectType` is a “deep” global variable, and offers the opportunity to use it in a “double dynamic” reference, like so:

```visualforce
$ObjectType[sObjectName].fields[fieldName].Type
```

Here’s an example that uses dynamic globals to provide a general object viewer. First, create a new controller (not extension) named `DynamicObjectHandler`:


```apex_code
public class DynamicObjectHandler {

    // This class acts as a controller for the DynamicObjectViewer component
    
    private String objType;
    private List<String> accessibleFields;

    public sObject obj { 
        get; 
        set {
	          setObjectType(value);
	          discoverAccessibleFields(value);
	          obj = reloadObjectWithAllFieldData();
        } 
    }
    
    // The sObject type as a string
    public String getObjectType() {
    	  return(this.objType);
    }
    public String setObjectType(sObject newObj) {
        this.objType = newObj.getSObjectType().getDescribe().getName();
        return(this.objType);
    }
    
    // List of accessible fields on the sObject
    public List<String> getAccessibleFields() {
     	return(this.accessibleFields);
    }
    
    private void discoverAccessibleFields(sObject newObj) {
        this.accessibleFields = new List<String>();
        Map<String, Schema.SobjectField> fields = 
            newObj.getSObjectType().getDescribe().fields.getMap();
        for (String s : fields.keySet()) {
            if ((s != 'Name') && (fields.get(s).getDescribe().isAccessible())) {
                this.accessibleFields.add(s);
            }
        }
    }
    
    private sObject reloadObjectWithAllFieldData() {
        String qid = ApexPages.currentPage().getParameters().get('id');
        String theQuery = 'SELECT ' + joinList(getAccessibleFields(), ', ') + 
                          ' FROM ' + getObjectType() + 
                          ' WHERE Id = :qid';
        return(Database.query(theQuery));    	
    }
    
    // Join an Apex List of fields into a SELECT fields list string
    private static String joinList(List<String> theList, String separator) {

        if (theList == null)   { return null; }
        if (separator == null) { separator = ''; }

        String joined = '';
        Boolean firstItem = true;
        for (String item : theList) {
            if(null != item) {
                if(firstItem){ firstItem = false; }
                else { joined += separator; }
                joined += item;
            }
        }
        return joined;
    }
}
```

There’s a number of things that are worth noting in this controller:

-   Visualforce components can’t use controller extensions, so this class is written as a controller instead. There is no constructor defined, so the class uses the default constructor.
-   To collect metadata for an object, the controller must know the object. Visualforce constructors can’t take arguments so there is no way to know what the object of interest is at the time of instantiation. Instead, the metadata discovery is triggered by the setting of the public property `obj`.
-   Several of the methods in this class use system schema discovery methods, in slightly different ways than prior examples.

The next piece is a Visualforce component that displays schema information about an object, as well as the specific values of the record that is queried. Create a new Visualforce component named `DynamicObjectViewer` with the following code:


```apex_page
<apex:component controller="DynamicObjectHandler">
    <apex:attribute name="rec" type="sObject" required="true"
        description="The object to be displayed." assignTo="{!obj}"/>

    <apex:form >
    <apex:pageBlock title="{!objectType}">
        <apex:pageBlockSection title="Fields" columns="1">
            <apex:dataTable value="{!accessibleFields}" var="f">
                <apex:column >
                    <apex:facet name="header">Label</apex:facet>
                    <apex:outputText value="{!$ObjectType[objectType].fields[f].Label}"/>
                </apex:column>
                <apex:column >
                    <apex:facet name="header">API Name</apex:facet>
                    <apex:outputText value="{!$ObjectType[objectType].fields[f].Name}"/>
                </apex:column>
                <apex:column >
                    <apex:facet name="header">Type</apex:facet>
                    <apex:outputText value="{!$ObjectType[objectType].fields[f].Type}"/>
                </apex:column>
                <apex:column >
                    <apex:facet name="header">Value</apex:facet>
                    <apex:outputText value="{!obj[f]}"/>
                </apex:column>
            </apex:dataTable>
        </apex:pageBlockSection>
        
        <apex:pageBlockSection columns="4">
            <apex:commandButton value="View"
                action="{!URLFOR($Action[objectType].View, obj.Id)}"/>
            <apex:commandButton value="Edit"
                action="{!URLFOR($Action[objectType].Edit, obj.Id)}"/>
            <apex:commandButton value="Clone"
                action="{!URLFOR($Action[objectType].Clone, obj.Id)}"/>
            <apex:commandButton value="Delete"
                action="{!URLFOR($Action[objectType].Delete, obj.Id)}"/>
        </apex:pageBlockSection>
    </apex:pageBlock>
    </apex:form>
    
</apex:component>
```

Notice the following:

-   Any page that uses this component must look up a record. To do so, use the standard controller for that object, and specify the `Id` of the record in the URL. For example, https://&lt;MyDomain_login_URL&gt;/apex/DynamicContactPage?id=003D000000Q5GHE.
-   The selected record is immediately passed into the component’s `obj` attribute. This parameter is used for all of the object metadata discovery.
-   The three double dynamic references, which start with `$ObjectType[objectType].fields[f]`, display the metadata for each field, while the normal dynamic reference displays the actual value of the field.
-   For the data value, the value is `{!obj[f]}`, using a getter method in the controller, not the perhaps more natural `{!rec[f]}`, which is the parameter to the component. The reason is simple, the `obj` attribute has been updated to load data for all of the fields, while `rec` has remained unchanged from what was loaded by the standard controller, and so only has the `Id` field loaded.

Finally, the new component can be used to create any number of simple Visualforce pages that use the component to display a record detail and schema info page, such as these two pages:


```apex_page
<apex:page standardController="Account"> 
    <c:DynamicObjectViewer rec="{!account}"/>
</apex:page>
```


```apex_page
<apex:page standardController="Contact">
    <c:DynamicObjectViewer rec="{!contact}"/>
</apex:page>
```

**See Also**  


-   [$ObjectType](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/variables/pages-variables-global-objecttype.md)
-   [Field Schema Details Available Using $ObjectType](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/variables/pages-variables-global-objecttype-schema-fields-reference.md)
-   [Object Schema Details Available Using $ObjectType](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/variables/pages-variables-global-objecttype-schema-objects-reference.md)

