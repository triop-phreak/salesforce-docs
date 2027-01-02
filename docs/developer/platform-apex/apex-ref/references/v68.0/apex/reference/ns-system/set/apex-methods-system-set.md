---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2440a85f7f466f11ade9b629c229bd682abdc1c88cb1ede0d9feca017aacad8a
title: Set Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/set/apex-methods-system-set.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d61fc337d2f4e4eee5ecbe8de356dd7343c030a8486ef8fb6d2059e48fdd901e
products:
  - Salesforce Platform
---

# Set Class

Represents a collection of unique elements with no duplicate values.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The Set methods work on a set, that is, an unordered collection of elements that was initialized using the `set` keyword. Set elements can be of any data type—primitive types, collections, sObjects, user-defined types, and built-in Apex types. Set methods are all instance methods, that is, they all operate on a particular instance of a Set. The following are the instance methods for sets.

**note:** -   Uniqueness of set elements of user-defined types is determined by the [`equals` and `hashCode` methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps-keys-userdefined.html), which you provide in your classes. Uniqueness of all other non-primitive types is determined by comparing the objects’ fields.
-   If the set contains String elements, the elements are case-sensitive. Two set elements that differ only by case are considered distinct.

For more information on sets, see [Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-sets.html).

-   **[Set Constructors](#set-constructors)**  

-   **[Set Methods](#set-methods)**  


## Set Constructors

The following are constructors for `Set`.

-   **[Set\<T\>()](#sett)**  


    Creates a new instance of the `Set` class. A set can hold elements of any data type T.

-   **[Set\<T\>(setToCopy)](#settsettocopy)**  


    Creates a new instance of the `Set` class by copying the elements of the specified set. T is the data type of the elements in both sets and can be any data type.

-   **[Set\<T\>(listToCopy)](#settlisttocopy)**  


    Creates a new instance of the `Set` class by copying the list elements. T is the data type of the elements in the set and list and can be any data type.


### Set\<T>()

Creates a new instance of the `Set` class. A set can hold elements of any data type T.

#### Signature

`public Set<T>()`



#### Example


```apex
// Create a set of strings
Set<String> s1 = new Set<String>();
// Add two strings to it
s1.add('item1');
s1.add('item2');

```

### Set\<T>(setToCopy)

Creates a new instance of the `Set` class by copying the elements of the specified set. T is the data type of the elements in both sets and can be any data type.

#### Signature

`public Set<T>(Set<T> setToCopy)`



#### Parameters

-   **_setToCopy_**:

    Type: Set\<T\>

    The set to initialize this set with.


#### Example


```apex
Set<String> s1 = new Set<String>();
s1.add('item1');
s1.add('item2');
Set<String> s2 = new Set<String>(s1);
// The set elements in s2 are copied from s1
System.debug(s2);
```

### Set\<T>(listToCopy)

Creates a new instance of the `Set` class by copying the list elements. T is the data type of the elements in the set and list and can be any data type.

#### Signature

`public Set<T>(List<T> listToCopy)`



#### Parameters

-   **_listToCopy_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The list to copy the elements of into this set.


#### Example


```apex
List<Integer> ls = new List<Integer>();
ls.add(1);
ls.add(2);
// Create a set based on a list
Set<Integer> s1 = new Set<Integer>(ls);
// Elements are copied from the list to this set
System.debug(s1);// DEBUG|{1, 2}
```

## Set Methods

The following are methods for `Set`. All are instance methods.

-   **[add(setElement)](#addsetelement)**  


    Adds an element to the set if it is not already present.

-   **[addAll(fromList)](#addallfromlist)**  


    Adds all of the elements in the specified list to the set if they are not already present.

-   **[addAll(fromSet)](#addallfromset)**  


    Adds all of the elements in the specified set to the set that calls the method if they are not already present.

-   **[clear()](#clear)**  


    Removes all of the elements from the set.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the set.

-   **[contains(setElement)](#containssetelement)**  


    Returns `true` if the set contains the specified element.

-   **[containsAll(listToCompare)](#containsalllisttocompare)**  


    Returns `true` if the set contains all of the elements in the specified list. The list must be of the same type as the set that calls the method.

-   **[containsAll(setToCompare)](#containsallsettocompare)**  


    Returns `true` if the set contains all of the elements in the specified set. The specified set must be of the same type as the original set that calls the method.

-   **[equals(set2)](#equalsset2)**  


    Compares this set with the specified set and returns `true` if both sets are equal; otherwise, returns `false`.

-   **[hashCode()](#hashcode)**  


    Returns the hashcode corresponding to this set and its contents.

-   **[isEmpty()](#isempty)**  


    Returns `true` if the set has zero elements.

-   **[remove(setElement)](#removesetelement)**  


    Removes the specified element from the set if it is present.

-   **[removeAll(listOfElementsToRemove)](#removealllistofelementstoremove)**  


    Removes the elements in the specified list from the set if they are present.

-   **[removeAll(setOfElementsToRemove)](#removeallsetofelementstoremove)**  


    Removes the elements in the specified set from the original set if they are present.

-   **[retainAll(listOfElementsToRetain)](#retainalllistofelementstoretain)**  


    Retains only the elements in this set that are contained in the specified list.

-   **[retainAll(setOfElementsToRetain)](#retainallsetofelementstoretain)**  


    Retains only the elements in the original set that are contained in the specified set.

-   **[size()](#size)**  


    Returns the number of elements in the set (its cardinality).

-   **[toString()](#tostring)**  


    Returns the string representation of the set.


### add(setElement)

Adds an element to the set if it is not already present.

#### Signature

`public Boolean add(Object setElement)`



#### Parameters

-   **_setElement_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

This method returns true if the original set changed as a result of the call. For example:


```apex
Set<String> myString = new Set<String>{'a', 'b', 'c'};
Boolean result = myString.add('d');
Assert.isTrue(result);
```

### addAll(fromList)

Adds all of the elements in the specified list to the set if they are not already present.

#### Signature

`public Boolean addAll(List<Object> fromList)`



#### Parameters

-   **_fromList_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the *union* of the list and the set. The list must be of the same type as the set that calls the method.

### addAll(fromSet)

Adds all of the elements in the specified set to the set that calls the method if they are not already present.

#### Signature

`public Boolean addAll(Set<Object> fromSet)`



#### Parameters

-   **_fromSet_**:

    Type: [Set](#set-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the *union* of the two sets. The specified set must be of the same type as the original set that calls the method.

#### Example


```apex
Set<String> myString = new Set<String>{'a', 'b'};
Set<String> sString = new Set<String>{'c'};

Boolean result1 = myString.addAll(sString);
Assert.isTrue(result1);

```

### clear()

Removes all of the elements from the set.

#### Signature

`public Void clear()`



#### Return Value

Type: Void

### clone()

Makes a duplicate copy of the set.

#### Signature

`public Set<Object> clone()`



#### Return Value

Type: [Set](#set-class) (of same type)

### contains(setElement)

Returns `true` if the set contains the specified element.

#### Signature

`public Boolean contains(Object setElement)`



#### Parameters

-   **_setElement_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Set<String> myString = new Set<String>{'a', 'b'};
Boolean result = myString.contains('z');
Assert.isFalse(result);

```

### containsAll(listToCompare)

Returns `true` if the set contains all of the elements in the specified list. The list must be of the same type as the set that calls the method.

#### Signature

`public Boolean containsAll(List<Object> listToCompare)`



#### Parameters

-   **_listToCompare_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### containsAll(setToCompare)

Returns `true` if the set contains all of the elements in the specified set. The specified set must be of the same type as the original set that calls the method.

#### Signature

`public Boolean containsAll(Set<Object> setToCompare)`



#### Parameters

-   **_setToCompare_**:

    Type: [Set](#set-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Set<String> myString = new Set<String>{'a', 'b'};
Set<String> sString = new Set<String>{'c'};
Set<String> rString = new Set<String>{'a', 'b', 'c'};

Boolean result1, result2;
result1 = myString.addAll(sString);
Assert.isTrue(result1);

result2 = myString.containsAll(rString);
Assert.isTrue(result2);
```

### equals(set2)

Compares this set with the specified set and returns `true` if both sets are equal; otherwise, returns `false`.

#### Signature

`public Boolean equals(Set<Object> set2)`



#### Parameters

-   **_set2_**:

    Type: [Set](#set-class)\<Object\>

    The _set2_ argument is the set to compare this set with.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

Two sets are equal if their elements are equal, regardless of their order. The `==` operator is used to compare the elements of the sets.

The `==` operator is equivalent to calling the `equals` method, so you can call `set1.equals(set2);` instead of `set1 == set2;`.

### hashCode()

Returns the hashcode corresponding to this set and its contents.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### isEmpty()

Returns `true` if the set has zero elements.

#### Signature

`public Boolean isEmpty()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Set<Integer> mySet = new Set<Integer>();
Boolean result = mySet.isEmpty();
Assert.isTrue(result);
```

### remove(setElement)

Removes the specified element from the set if it is present.

#### Signature

`public Boolean remove(Object setElement)`



#### Parameters

-   **_setElement_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the original set changed as a result of the call.

### removeAll(listOfElementsToRemove)

Removes the elements in the specified list from the set if they are present.

#### Signature

`public Boolean removeAll(List<Object> listOfElementsToRemove)`



#### Parameters

-   **_listOfElementsToRemove_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the _relative complement_ of the two sets. The list must be of the same type as the set that calls the method.

#### Example


```apex
Set<integer> mySet = new Set<integer>{1, 2, 3};
List<integer> myList = new List<integer>{1, 3};
Boolean result = mySet.removeAll(myList);
Assert.isTrue(result);
Integer result2 = mySet.size();
Assert.areEqual(1, result2);
```

### removeAll(setOfElementsToRemove)

Removes the elements in the specified set from the original set if they are present.

#### Signature

`public Boolean removeAll(Set<Object> setOfElementsToRemove)`



#### Parameters

-   **_setOfElementsToRemove_**:

    Type: [Set](#set-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the _relative complement_ of the two sets. The specified set must be of the same type as the original set that calls the method.

### retainAll(listOfElementsToRetain)

Retains only the elements in this set that are contained in the specified list.

#### Signature

`public Boolean retainAll(List<Object> listOfElementsToRetain)`



#### Parameters

-   **_listOfElementsToRetain_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<Object\>


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the *intersection* of the list and the set. The list must be of the same type as the set that calls the method.

#### Example


```apex
Set<integer> mySet = new Set<integer>{1, 2, 3};
List<integer> myList = new List<integer>{1, 3};
Boolean result = mySet.retainAll(myList);
Assert.isTrue(result);

```

### retainAll(setOfElementsToRetain)

Retains only the elements in the original set that are contained in the specified set.

#### Signature

`public Boolean retainAll(Set setOfElementsToRetain)`



#### Parameters

-   **_setOfElementsToRetain_**:

    Type: [Set](#set-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

Returns `true` if the original set changed as a result of the call.

#### Usage

This method results in the *intersection* of the two sets. The specified set must be of the same type as the original set that calls the method.

### size()

Returns the number of elements in the set (its cardinality).

#### Signature

`public Integer size()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Set<Integer> mySet = new Set<Integer>{1, 2, 3};
Set<Integer> retainSet = new Set<Integer>{1, 3};
Boolean result = mySet.retainAll(retainSet);

Assert.isTrue(result, 'Expected to have changed mySet');

Integer retainedSetSize = mySet.size();
Assert.areEqual(2, retainedSetSize);
```

### toString()

Returns the string representation of the set.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

When used in cyclic references, the output is truncated to prevent infinite recursion. When used with large collections, the output is truncated to avoid exceeding total heap size and maximum CPU time.

-   Up to 10 items per collection are included in the output, followed by an ellipsis (…).
-   If the same object is included multiple times in a collection, it’s shown in the output only once; subsequent references are shown as `(already output)`.

