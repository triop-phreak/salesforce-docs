---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1d12f1b8314ab3e39d76fe6dd94ecf5703e22bfda42fadbaba9cb62ef075528d
title: Map Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_methods_system_map.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c1ef73280e488aec441fbc453187a31d9c000080d49cbb9b5061d856e44f6fd
description: Contains methods for the Map collection type.Creates a new instance of the Map class. T1 is the data type of the keys and T2 is the data type of the values.Creates a new instance of the Map class and initializes it by copying the entries from the specified map. T1 is the data type of the keys and T2 is the data type of the values.Creates a new instance of the Map class and populates it with the passed-in list of sObject records. The keys are populated with the sObject IDs and the values are the sObjects. Removes all of the key-value mappings from the map.Makes a duplicate copy of the map. Returns true if the map contains a mapping for the specified key.Makes a duplicate copy of a map, including sObject records if this is a map with sObject record values.Compares this map with the specified map and returns true if both maps are equal; otherwise, returns false.Returns the value to which the specified key is mapped, or null if the map contains no value for this key. Returns the token of the sObject type that makes up the map values.Returns the hashcode corresponding to this map.Returns true if the map has zero key-value pairs.Returns a set that contains all of the keys in the map.Associates the specified value with the specified key in the map.Copies all of the mappings from the specified map to the original map.Adds the list of sObject records to a map declared as Map<ID, sObject> or Map<String, sObject>.Removes the mapping for the specified key from the map, if present, and returns the corresponding value.Returns the number of key-value pairs in the map. Returns the string representation of the map.Returns a list that contains all the values in the map.
---
# Map Class

Contains methods for the Map collection type.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

## Usage

The Map methods are all instance methods, that is, they operate on a particular instance of a map. The following are the instance methods for maps.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

- Map keys and values can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types.
- Uniqueness of map keys of user-defined types is determined by the [equals and hashCode methods](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/langCon_apex_collections_maps_keys_userdefined.htm), which you provide in your classes. Uniqueness of keys of all other non-primitive types, such as sObject keys, is determined by comparing the objects’ field values. Use caution when you use an sObject as a map key because when the sObject is changed, it no longer maps to the same value. For information and examples, see [https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex\_map\_sobject\_considerations.htm](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_map_sobject_considerations.htm "HTML (New Window)")
- Map keys of type String are case-sensitive. Two keys that differ only by the case are considered unique and have corresponding distinct Map entries. Subsequently, the Map methods, including put, get, containsKey, and remove treat these keys as distinct.
- With the keySet() method, the returned keySet is backed by the map and reflects any changes made to the map, and vice versa.

For more information on maps, see [Maps](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/langCon_apex_collections_maps.htm).

- **[Map Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_constructors)**
- **[Map Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_methods)**

## Map Constructors

The following are constructors for Map.

- **[Map<T1,T2>()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_ctor_3)**  
    Creates a new instance of the Map class. T1 is the data type of the keys and T2 is the data type of the values.
- **[Map<T1,T2>(mapToCopy)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_ctor_2)**  
    Creates a new instance of the Map class and initializes it by copying the entries from the specified map. T1 is the data type of the keys and T2 is the data type of the values.
- **[Map<ID,sObject>(recordList)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_ctor)**  
    Creates a new instance of the Map class and populates it with the passed-in list of sObject records. The keys are populated with the sObject IDs and the values are the sObjects.

### Map<T1,T2>()

Creates a new instance of the Map class. T1 is the data type of the keys and T2 is the data type of the values.

#### Signature

public Map<T1,T2>()

#### Example

Map<Integer, String\> m1 = new Map<Integer, String\>();
m1.put(1, 'First item');
m1.put(2, 'Second item');

### Map<T1,T2>(mapToCopy)

Creates a new instance of the Map class and initializes it by copying the entries from the specified map. T1 is the data type of the keys and T2 is the data type of the values.

#### Signature

public Map<T1,T2>(Map<T1,T2> mapToCopy)

#### Parameters

- **mapToCopy**: Type: Map<T1, T2> The map to initialize this map with. T1 is the data type of the keys and T2 is the data type of the values. All map keys and values are copied to this map.

#### Example

Map<Integer, String\> m1 = new Map<Integer, String\>();
m1.put(1, 'First item');
m1.put(2, 'Second item');
Map<Integer, String\> m2 = new Map<Integer, String\>(m1);
// The map elements of m2 are copied from m1
System.debug(m2);

### Map<ID,sObject>(recordList)

Creates a new instance of the Map class and populates it with the passed-in list of sObject records. The keys are populated with the sObject IDs and the values are the sObjects.

#### Signature

public Map<ID,sObject>(List<sObject> recordList)

#### Parameters

- **recordList**: Type: List<sObject> The list of sObjects to populate the map with.

#### Example

List<Account> ls = \[SELECT Id,Name FROM Account WITH USER\_MODE\];
Map<Id, Account> m = new Map<Id, Account>(ls);

## Map Methods

The following are methods for Map. All are instance methods.

- **[clear()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_clear)**  
    Removes all of the key-value mappings from the map.
- **[clone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_clone)**  
    Makes a duplicate copy of the map.
- **[containsKey(key)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_containsKey)**  
    Returns true if the map contains a mapping for the specified key.
- **[deepClone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_deepClone)**  
    Makes a duplicate copy of a map, including sObject records if this is a map with sObject record values.
- **[equals(map2)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_equals)**  
    Compares this map with the specified map and returns true if both maps are equal; otherwise, returns false.
- **[get(key)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_get)**  
    Returns the value to which the specified key is mapped, or null if the map contains no value for this key.
- **[getSObjectType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_getSObjectType)**  
    Returns the token of the sObject type that makes up the map values.
- **[hashCode()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_hashCode)**  
    Returns the hashcode corresponding to this map.
- **[isEmpty()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_isEmpty)**  
    Returns true if the map has zero key-value pairs.
- **[keySet()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_keySet)**  
    Returns a set that contains all of the keys in the map.
- **[put(key, value)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_put)**  
    Associates the specified value with the specified key in the map.
- **[putAll(fromMap)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_putAll)**  
    Copies all of the mappings from the specified map to the original map.
- **[putAll(sobjectArray)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_putAll_2)**  
    Adds the list of sObject records to a map declared as Map<ID, sObject> or Map<String, sObject>.
- **[remove(key)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_remove)**  
    Removes the mapping for the specified key from the map, if present, and returns the corresponding value.
- **[size()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_size)**  
    Returns the number of key-value pairs in the map.
- **[toString()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_toString)**  
    Returns the string representation of the map.
- **[values()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_System_Map_values)**  
    Returns a list that contains all the values in the map.

### clear()

Removes all of the key-value mappings from the map.

#### Signature

public Void clear()

#### Return Value

Type: Void

### clone()

Makes a duplicate copy of the map.

#### Signature

public Map<Object, Object\> clone()

#### Return Value

Type: [Map](#apex_methods_system_map "Contains methods for the Map collection type.") (of same type)

#### Usage

If this is a map with sObject record values, the duplicate map will only be a shallow copy of the map. That is, the duplicate will have references to each sObject record, but the records themselves are not duplicated. For example:

To also copy the sObject records, you must use the deepClone method.

#### Example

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

### containsKey(key)

Returns true if the map contains a mapping for the specified key.

#### Signature

public Boolean containsKey(Object key)

#### Parameters

- **key**: Type: Object

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Boolean contains = colorCodes.containsKey('Blue');
Assert.isTrue(contains);

### deepClone()

Makes a duplicate copy of a map, including sObject records if this is a map with sObject record values.

#### Signature

public Map<Object, Object\> deepClone()

#### Return Value

Type: [Map](#apex_methods_system_map "Contains methods for the Map collection type.") (of the same type)

#### Usage

To make a shallow copy of a map without duplicating the sObject records it contains, use the clone() method.

#### Example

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

### equals(map2)

Compares this map with the specified map and returns true if both maps are equal; otherwise, returns false.

#### Signature

public Boolean equals(Map map2)

#### Parameters

- **map2**: Type: [Map](#apex_methods_system_map "Contains methods for the Map collection type.") The map2 argument is the map to compare this map with.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

#### Usage

Two maps are equal if their key/value pairs are identical, regardless of the order of those pairs. The \== operator is used to compare the map keys and values.

The \== operator is equivalent to calling the equals method, so you can call map1.equals(map2); instead of map1 == map2;.

### get(key)

Returns the value to which the specified key is mapped, or null if the map contains no value for this key.

#### Signature

public Object get(Object key)

#### Parameters

- **key**: Type: Object

#### Return Value

Type: Object

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

String code = colorCodes.get('Blue');

Assert.areEqual('0000A0', code);

// The following is not a color in the map 
String code2 = colorCodes.get('Magenta');
Assert.isNull(code2);

### getSObjectType()

Returns the token of the sObject type that makes up the map values.

#### Signature

public Schema.SObjectType getSObjectType()

#### Return Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm#apex_class_Schema_SObjectType "A Schema.sObjectType object is returned from the field describe result using the getReferenceTo method, or from the sObject describe result using the getSObjectType method.")

#### Usage

Use this method with describe information, to determine if a map contains sObjects of a particular type.

Note that this method can only be used with maps that have sObject values.

For more information, see [Understanding Apex Describe Information](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dynamic_describe_objects_understanding.htm).

#### Example

// Create a generic sObject variable.
SObject sObj = Database.query('SELECT Id FROM Account LIMIT 1', AccessLevel.USER\_MODE);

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

### hashCode()

Returns the hashcode corresponding to this map.

#### Signature

public Integer hashCode()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

### isEmpty()

Returns true if the map has zero key-value pairs.

#### Signature

public Boolean isEmpty()

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();
Boolean empty = colorCodes.isEmpty();
Assert.isTrue(empty);

### keySet()

Returns a set that contains all of the keys in the map.

#### Signature

public Set<Object\> keySet()

#### Return Value

Type: [Set](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_set.htm#apex_methods_system_set "Represents a collection of unique elements with no duplicate values.") (of key type)

The returned keySet is backed by the map, so the keySet reflects any changes made to the map, and vice-versa.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Set <String\> colorSet = new Set<String\>();
colorSet = colorCodes.keySet();

### put(key, value)

Associates the specified value with the specified key in the map.

#### Signature

public Object put(Object key, Object value)

#### Parameters

- **key**: Type: Object
- **value**: Type: Object

#### Return Value

Type: Object

#### Usage

If the map previously contained a mapping for this key, the old value is returned by the method and then replaced.

If the key is a string, the key value is case-sensitive.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'ff0000');
colorCodes.put('Red', '#FF0000');
// Red is now #FF0000

### putAll(fromMap)

Copies all of the mappings from the specified map to the original map.

#### Signature

public Void putAll(Map fromMap)

#### Parameters

- **fromMap**: Type: [Map](#apex_methods_system_map "Contains methods for the Map collection type.")

#### Return Value

Type: Void

#### Usage

The new mappings from fromMap are merged with any mappings that existed in the original map. If any of the keys match, the original map values are replaced by corresponding values in the new mapping.

#### Example

Map<String, String\> map1 = new Map<String, String\>();
map1.put('Red','FF0000');
Map<String, String\> map2 = new Map<String, String\>();
map2.put('Blue','0000FF');
// Add map1 entries to map2
map2.putAll(map1);
Assert.areEqual(2, map2.size());

### putAll(sobjectArray)

Adds the list of sObject records to a map declared as Map<ID, sObject> or Map<String, sObject>.

#### Signature

public Void putAll(sObject\[\] sobjectArray)

#### Parameters

- **sobjectArray**: Type: [sObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_methods_system_sobject "Contains methods for the sObject data type.")\[\]

#### Return Value

Type: Void

#### Usage

This method is similar to calling the Map constructor with the same input.

#### Example

List<Account> accts = new List<Account>();
accts.add(new Account(Name='Account1'));
accts.add(new Account(Name='Account2'));
// Insert accounts so their IDs are populated.
insert as user accts;
Map<Id, Account> m = new Map<Id, Account>();
// Add all the records to the map.
m.putAll(accts);
Assert.areEqual(2, m.size());

### remove(key)

Removes the mapping for the specified key from the map, if present, and returns the corresponding value.

#### Signature

public Object remove(Key key)

#### Parameters

- **key**: Type: Key

#### Return Value

Type: Object

#### Usage

If the key is a string, the key value is case-sensitive.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

String myColor = colorCodes.remove('Blue');
String code2 = colorCodes.get('Blue');

Assert.isNull(code2);

### size()

Returns the number of key-value pairs in the map.

#### Signature

public Integer size()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

Integer mSize = colorCodes.size();
Assert.areEqual(2, mSize);

### toString()

Returns the string representation of the map.

#### Signature

public String toString()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Usage

When used in cyclic references, the output is truncated to prevent infinite recursion. When used with large collections, the output is truncated to avoid exceeding total heap size and maximum CPU time.

- Up to 10 items per collection are included in the output, followed by an ellipsis (…).
- If the same object is included multiple times in a collection, it’s shown in the output only once; subsequent references are shown as (already output).

### values()

Returns a list that contains all the values in the map.

#### Signature

public List<Object\> values()

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<Object>

#### Usage

The order of map elements is deterministic. You can rely on the order being the same in each subsequent execution of the same code. For example, suppose the values() method returns a list containing value1 and index 0 and value2 and index 1. Subsequent runs of the same code result in those values being returned in the same order.

#### Example

Map<String, String\> colorCodes = new Map<String, String\>();

colorCodes.put('Red', 'FF0000');
colorCodes.put('Blue', '0000A0');

List<String\> colors = new List<String\>();
colors = colorCodes.values();