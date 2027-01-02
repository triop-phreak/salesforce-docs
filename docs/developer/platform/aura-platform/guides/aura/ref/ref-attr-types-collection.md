---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad1c66ccc66fb4af7148627dc63be74676c6a2a306bd98b9e9f48192b19b3f64
title: Collection Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d0c9da8c63847281e19305a1d2ec02eb0eddc58f1670dbb02e167103b1fd226
products:
  - Salesforce Platform
---

# Collection Types

Here are the supported collection type values.

|type|Example|Description|
|----|-------|-----------|
|_type_[] (Array)|`<aura:attribute name="colorPalette" type="String[]" default="['red', 'green', 'blue']" />`|An array of items of a defined type.|
|`List`|`<aura:attribute name="colorPalette" type="List" default="['red', 'green', 'blue']" />`|An ordered collection of items.|
|`Map`|`<aura:attribute name="sectionLabels" type="Map" default="{ a: 'label1', b: 'label2' }" />`|A collection that maps keys to values. A map can’t contain duplicate keys. Each key can map to at most one value. Use plain objects to represent Aura Maps in JavaScript. If you want to set map values in JavaScript, use `object[key] = value`. An attribute with no default value defaults to `null` in JavaScript. Use `default="{}"` in markup for an empty map.|
|`Set`|`<aura:attribute name="collection" type="Set" default="['red', 'green', 'blue']" />`|A collection that contains no duplicate elements. The order for set items is not guaranteed. For example, `"['red', 'green', 'blue']"` might be returned as `blue,green,red`.|

**Note:** To set a default value for Array, List, or Set types, surround comma-separated values with `[]`; for example `default="['red', 'green', 'blue']"`. Setting a default value without square brackets is deprecated and can lead to unexpected behavior.

**Important:** Don’t use JavaScript Maps (the `Map` object) for Map Aura types. Use plain JavaScript objects instead.

## Checking for Types

To determine a variable type, use `typeof` or a standard JavaScript method, such as `Array.isArray()`, instead. The `instanceof` operator is unreliable due to the potential presence of multiple windows or frames.

## Setting List Items

There are several ways to set items in a list. To use a client-side controller, create an attribute of type List and set the items using `component.set()`.

This example retrieves a list of numbers from a client-side controller when a button is clicked.


```nolang
<aura:attribute name="numbers" type="List"/>
<lightning:button onclick="{!c.getNumbers}" label="Display Numbers" />
<aura:iteration var="num" items="{!v.numbers}">
  {!num.value}
</aura:iteration>
```


```javascript
/** Client-side Controller **/
({
  getNumbers: function(component, event, helper) {
    var numbers = [];
    for (var i = 0; i < 20; i++) {
      numbers.push({
        value: i
      });
    }
    component.set("v.numbers", numbers); 
    }
})
```

## Working with Map Items

To add a key and value pair to a map, use the syntax `myMap['myNewKey'] = myNewValue`.


```javascript
var myMap = cmp.get("v.sectionLabels");
myMap['c'] = 'label3';
```

To retrieve a value, use `cmp.get("v.sectionLabels")['a']`.

Here’s a controller with a function that adds a value, retrieves a value, and iterates over a map.

```javascript
({
    addToMap : function(cmp, event, helper) {
        var myMap = cmp.get("v.sectionLabels");
        myMap['c'] = 'label3';
        console.log("myMap: " + JSON.stringify(myMap));
        
        // get map entry
        var entryA = myMap['a'];
        console.log("entryA: " + entryA);
        
        // iterate map
        for (var key in myMap){
            console.log("key: " + key + ", value: " + myMap[key]);
        }
    }
})
```

**See Also**  


-   [Passing Data to an Apex Controller](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-apex-pass-data.md)

