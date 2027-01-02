---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fb1860ef3cd8a0b3bc576a8d848688360659896bbdce79f8d2f31313029ac44
title: Map Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/map/apex-methods-system-map.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26a05713d9d526287467262f35fb2cdd7018bac3c03b2ccafd8d6b4b586aa1ce
products:
  - Salesforce Platform
---

# Map Class

Contains methods for the Map collection type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The Map methods are all instance methods, that is, they operate on a particular instance of a map. The following are the instance methods for maps.

**note:** -   Map keys and values can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.
-   Uniqueness of map keys of user-defined types is determined by the [`equals` and `hashCode` methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps-keys-userdefined.html), which you provide in your classes. Uniqueness of keys of all other non-primitive types, such as sObject keys, is determined by comparing the objects’ field values. Use caution when you use an sObject as a map key because when the sObject is changed, it no longer maps to the same value. For information and examples, see [sObject Map Considerations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-map-sobject-considerations.html).
-   Map keys of type String are case-sensitive. Two keys that differ only by the case are considered unique and have corresponding distinct Map entries. Subsequently, the Map methods, including `put`, `get`, `containsKey`, and `remove` treat these keys as distinct.
-   With the `keySet()` method, the returned keySet is backed by the map and reflects any changes made to the map, and vice versa.

For more information on maps, see [Maps](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html).

-   **[Map Constructors](#map-constructors)**  

-   **[Map Methods](#map-methods)**  


## Map Constructors

The following are constructors for `Map`.

-   **[Map\<T1,T2\>()](#mapt1t2)**  


    Creates a new instance of the `Map` class. T1 is the data type of the keys and T2 is the data type of the values.

-   **[Map\<T1,T2\>(mapToCopy)](#mapt1t2maptocopy)**  


    Creates a new instance of the `Map` class and initializes it by copying the entries from the specified map. T1 is the data type of the keys and T2 is the data type of the values.

-   **[Map\<ID,sObject\>(recordList)](#mapidsobjectrecordlist)**  


    Creates a new instance of the `Map` class and populates it with the passed-in list of sObject records. The keys are populated with the sObject IDs and the values are the sObjects.


### Map\<T1,T2>()

Creates a new instance of the `Map` class. T1 is the data type of the keys and T2 is the data type of the values.

#### Signature

`public Map<T1,T2>()`



#### Example


```apex
Map<Integer, String> m1 = new Map<Integer, String>();
m1.put(1, 'First item');
m1.put(2, 'Second item');

```

### Map\<T1,T2>(mapToCopy)

Creates a new instance of the `Map` class and initializes it by copying the entries from the specified map. T1 is the data type of the keys and T2 is the data type of the values.

#### Signature

`public Map<T1,T2>(Map<T1,T2> mapToCopy)`



#### Parameters

-   **_mapToCopy_**: Type: Map\<T1, T2\> The map to initialize this map with. T1 is the data type of the keys and T2 is the data type of the values. All map keys and values are copied to this map.

#### Example


```apex
Map<Integer, String> m1 = new Map<Integer, String>();
m1.put(1, 'First item');
m1.put(2, 'Second item');
Map<Integer, String> m2 = new Map<Integer, String>(m1);
// The map elements of m2 are copied from m1
System.debug(m2);
```

### Map\<ID,sObject>(recordList)

Creates a new instance of the `Map` class and populates it with the passed-in list of sObject records. The keys are populated with the sObject IDs and the values are the sObjects.

#### Signature

`public Map<ID,sObject>(List<sObject> recordList)`



#### Parameters

-   **_recordList_**: Type: List\<sObject\> The list of sObjects to populate the map with.

#### Example


```apex
List<Account> ls = [SELECT Id,Name FROM Account WITH USER_MODE];
Map<Id, Account> m = new Map<Id, Account>(ls);
```

## Map Methods

The following are methods for `Map`. All are instance methods.

-   **[clear()](#clear)**  


    Removes all of the key-value mappings from the map.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the map.

-   **[containsKey(key)](#containskeykey)**  


    Returns `true` if the map contains a mapping for the specified key.

-   **[deepClone()](#deepclone)**  


    Makes a duplicate copy of a map, including sObject records if this is a map with sObject record values.

-   **[equals(map2)](#equalsmap2)**  


    Compares this map with the specified map and returns `true` if both maps are equal; otherwise, returns `false`.

-   **[get(key)](#getkey)**  


    Returns the value to which the specified key is mapped, or `null` if the map contains no value for this key.

-   **[getSObjectType()](#getsobjecttype)**  


    Returns the token of the sObject type that makes up the map values.

-   **[hashCode()](#hashcode)**  


    Returns the hashcode corresponding to this map.

-   **[isEmpty()](#isempty)**  


    Returns true if the map has zero key-value pairs.

-   **[keySet()](#keyset)**  


    Returns a set that contains all of the keys in the map.

-   **[put(key, value)](#putkey-value)**  


    Associates the specified value with the specified key in the map.

-   **[putAll(fromMap)](#putallfrommap)**  


    Copies all of the mappings from the specified map to the original map.

-   **[putAll(sobjectArray)](#putallsobjectarray)**  


    Adds the list of sObject records to a map declared as Map\<ID, sObject\> or Map\<String, sObject\>.

-   **[remove(key)](#removekey)**  


    Removes the mapping for the specified key from the map, if present, and returns the corresponding value.

-   **[size()](#size)**  


    Returns the number of key-value pairs in the map.

-   **[toString()](#tostring)**  


    Returns the string representation of the map.

-   **[values()](#values)**  


    Returns a list that contains all the values in the map.


### clear()

Removes all of the key-value mappings from the map.

#### Signature

`public Void clear()`



#### Return Value

Type: Void

### clone()

Makes a duplicate copy of the map.

#### Signature

`public Map<Object, Object> clone()`





#### Return Value

Type: [Map](#map-class) (of same type)

#### Usage

If this is a map with sObject record values, the duplicate map will only be a shallow copy of the map. That is, the duplicate will have references to each sObject record, but the records themselves are not duplicated. For example:

To also copy the sObject records, you must use the `deepClone` method.

#### Example


```apex
Account a = new Account(
   Name='Acme', 
   BillingCity='New York');

Map<Integer, Account> map1 = new Map<Integer, Account> {};
map1.put(1, a);

Map<Integer, Account> map2 = map1.clone();
map1.get(1).BillingCity = 
'San Francisco';

Assert.areEqual(
   'San Francisco',
   map1.get(1).BillingCity);

Assert.areEqual(
   'San Francisco',
   map2.get(1).BillingCity);
```

### containsKey(key)

Returns `true` if the map contains a mapping for the specified key.

#### Signature

`public Boolean containsKey(Object key)`



#### Parameters

-   **_key_**: Type: Object

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Boolean contains = colorCodes.containsKey('Blue');
Assert.isTrue(contains);
```

### deepClone()

Makes a duplicate copy of a map, including sObject records if this is a map with sObject record values.

#### Signature

`public Map<Object, Object> deepClone()`





#### Return Value

Type: [Map](#map-class) (of the same type)

#### Usage

To make a shallow copy of a map without duplicating the sObject records it contains, use the `clone()` method.

#### Example


```apex
Account a = new Account(
   Name='Acme', 
   BillingCity='New York');

Map<Integer, Account> map1 = new Map<Integer, Account> {};

map1.put(1, a);

Map<Integer, Account> map2 = map1.deepClone();

// Update the first entry of map1
map1.get(1).BillingCity = 'San Francisco';
// Verify that the BillingCity is updated in map1 but not in map2
Assert.areEqual('San Francisco', map1.get(1).BillingCity);
Assert.areEqual('New York', map2.get(1).BillingCity);
```

### equals(map2)

Compares this map with the specified map and returns `true` if both maps are equal; otherwise, returns `false`.

#### Signature

`public Boolean equals(Map map2)`



#### Parameters

-   **_map2_**: Type: [Map](#map-class) The _map2_ argument is the map to compare this map with.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

Two maps are equal if their key/value pairs are identical, regardless of the order of those pairs. The `==` operator is used to compare the map keys and values.

The `==` operator is equivalent to calling the `equals` method, so you can call `map1.equals(map2);` instead of `map1 == map2;`.

### get(key)

Returns the value to which the specified key is mapped, or `null` if the map contains no value for this key.

#### Signature

`public Object get(Object key)`



#### Parameters

-   **_key_**: Type: Object

#### Return Value

Type: Object

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

String code = colorCodes.get('Blue');

Assert.areEqual('0000A0', code);

// The following is not a color in the map 
String code2 = colorCodes.get('Magenta');
Assert.isNull(code2);
```

### getSObjectType()

Returns the token of the sObject type that makes up the map values.

#### Signature

`public Schema.SObjectType getSObjectType()`



#### Return Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)

#### Usage

Use this method with describe information, to determine if a map contains sObjects of a particular type.

Note that this method can only be used with maps that have sObject values.

For more information, see [Understanding Apex Describe Information](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describe-objects-understanding.html).

#### Example


```apex
// Create a generic sObject variable.
SObject sObj = Database.query('SELECT Id FROM Account LIMIT 1', AccessLevel.USER_MODE);

// Verify if that sObject variable is an Account token.
Assert.areEqual(
   Account.sObjectType, 
   sObj.getSObjectType());

// Create a map of generic sObjects 
Map<Integer, Account> m = new Map<Integer, Account>();

// Verify if the map contains Account tokens.
Assert.areEqual(
   Account.sObjectType, 
   m.getSObjectType());

```

### hashCode()

Returns the hashcode corresponding to this map.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### isEmpty()

Returns true if the map has zero key-value pairs.

#### Signature

`public Boolean isEmpty()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();
Boolean empty = colorCodes.isEmpty();
Assert.isTrue(empty);
```

### keySet()

Returns a set that contains all of the keys in the map.

#### Signature

`public Set<Object> keySet()`



#### Return Value

Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/references/set/apex-methods-system-set.md#set-class) (of key type)

The returned keySet is backed by the map, so the keySet reflects any changes made to the map, and vice-versa.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Set <String> colorSet = new Set<String>();
colorSet = colorCodes.keySet();
```

### put(key, value)

Associates the specified value with the specified key in the map.

#### Signature

`public Object put(Object key, Object value)`



#### Parameters

-   **_key_**: Type: Object
-   **_value_**: Type: Object

#### Return Value

Type: Object

#### Usage

If the map previously contained a mapping for this key, the old value is returned by the method and then replaced.

If the key is a string, the key value is case-sensitive.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'ff0000');
colorCodes.put('Red', '#FF0000');
// Red is now #FF0000

```

### putAll(fromMap)

Copies all of the mappings from the specified map to the original map.

#### Signature

`public Void putAll(Map fromMap)`



#### Parameters

-   **_fromMap_**: Type: [Map](#map-class)

#### Return Value

Type: Void

#### Usage

The new mappings from _fromMap_ are merged with any mappings that existed in the original map. If any of the keys match, the original map values are replaced by corresponding values in the new mapping.

#### Example


```apex
Map<String, String> map1 = new Map<String, String>();
map1.put('Red','FF0000');
Map<String, String> map2 = new Map<String, String>();
map2.put('Blue','0000FF');
// Add map1 entries to map2
map2.putAll(map1);
Assert.areEqual(2, map2.size());
```

### putAll(sobjectArray)

Adds the list of sObject records to a map declared as Map\<ID, sObject> or Map\<String, sObject>.

#### Signature

`public Void putAll(sObject[] sobjectArray)`



#### Parameters

-   **_sobjectArray_**: Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]

#### Return Value

Type: Void

#### Usage

This method is similar to calling the Map constructor with the same input.

#### Example


```apex
List<Account> accts = new List<Account>();
accts.add(new Account(Name='Account1'));
accts.add(new Account(Name='Account2'));
// Insert accounts so their IDs are populated.
insert as user accts;
Map<Id, Account> m = new Map<Id, Account>();
// Add all the records to the map.
m.putAll(accts);
Assert.areEqual(2, m.size());
```

### remove(key)

Removes the mapping for the specified key from the map, if present, and returns the corresponding value.

#### Signature

`public Object remove(Key key)`



#### Parameters

-   **_key_**: Type: Key

#### Return Value

Type: Object

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

String myColor = colorCodes.remove('Blue');
String code2 = colorCodes.get('Blue');

Assert.isNull(code2);
```

### size()

Returns the number of key-value pairs in the map.

#### Signature

`public Integer size()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Integer mSize = colorCodes.size();
Assert.areEqual(2, mSize);
```

### toString()

Returns the string representation of the map.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

When used in cyclic references, the output is truncated to prevent infinite recursion. When used with large collections, the output is truncated to avoid exceeding total heap size and maximum CPU time.

-   Up to 10 items per collection are included in the output, followed by an ellipsis (…).
-   If the same object is included multiple times in a collection, it’s shown in the output only once; subsequent references are shown as `(already output)`.

### values()

Returns a list that contains all the values in the map.

#### Signature

`public List<Object> values()`





#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<Object>

#### Usage

The order of map elements is deterministic. You can rely on the order being the same in each subsequent execution of the same code. For example, suppose the `values()` method returns a list containing `value1` and index 0 and `value2` and index 1. Subsequent runs of the same code result in those values being returned in the same order.

#### Example


```apex
Map<String, String> colorCodes = new Map<String, String>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

List<String> colors = new List<String>();
colors = colorCodes.values();
```

