---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479d796a311ab7bd57d9445bfb95db0919dc978b70bb123c2ac7ee209d4d9d17
title: Comparable Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/comparable/apex-comparable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-comparable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 598fbf23ba758eab305177d335c1a0f9bbb32060d3e86639b34c6563ffddd8e0
products:
  - Salesforce Platform
---

# Comparable Interface

Adds sorting support for Lists that contain non-primitive types, that is, Lists of user-defined types. Your implementation must explicitly handle null inputs in the `compareTo()` method to avoid a null pointer exception.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

To add List sorting support for your Apex class, you must implement the `Comparable` interface with its `compareTo` method in your class.

To implement the `Comparable` interface, you must first declare a class with the `implements` keyword as follows:


```apex
public with sharing class Employee implements Comparable {
    //implementation
}
```

Next, your class must provide an implementation for the following method:


```apex
public Integer compareTo(Object compareTo) {
    // Your code here
}
```

The implemented method must be declared as `global` or `public`.

-   **[Comparable Methods](#comparable-methods)**  

-   **[Comparable Example Implementation](#comparable-example-implementation)**  


**See Also**  


-   [List Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)

## Comparable Methods

The following are methods for `Comparable`.

-   **[compareTo(objectToCompareTo)](#comparetoobjecttocompareto)**  


    Returns an Integer value that is the result of the comparison.


### compareTo(objectToCompareTo)

Returns an Integer value that is the result of the comparison.

#### Signature

`public Integer compareTo(Object objectToCompareTo)`



#### Parameters

-   **_objectToCompareTo_**:

    Type: Object


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

The implementation of this method returns the following values:

-   0 if this instance and _objectToCompareTo_ are equal
-   \> 0 if this instance is greater than _objectToCompareTo_
-   \< 0 if this instance is less than _objectToCompareTo_

If this object instance and _objectToCompareTo_ are incompatible, a `System.TypeException` is thrown.

## Comparable Example Implementation

This example implements the `Comparable` interface. The `compareTo` method in this example compares the employee of this class instance with the employee passed in the argument. The method returns an Integer value based on the comparison of the employee IDs.


```apex
public with sharing class Employee implements Comparable {

    public Long id;
    public String name;
    public String phone;
    
    // Constructor
    public Employee(Long i, String n, String p) {
        id = i;
        name = n;
        phone = p;
    }
    
    // Implement the compareTo() method
    public Integer compareTo(Object compareTo) {
        Employee compareToEmp = (Employee)compareTo;
        if (id == compareToEmp.id) return 0;
        if (id > compareToEmp.id) return 1;
        return -1;        
    }
}
```

This example tests the sort order of a list of `Employee` objects.


```apex
@IsTest
private with sharing class EmployeeSortingTest {
    @IsTest
    static void test1() {
        List<Employee> empList = new List<Employee>();
        empList.add(new Employee(101,'Joe Smith', '4155551212'));
        empList.add(new Employee(101,'J. Smith', '4155551212'));
        empList.add(new Employee(25,'Caragh Smith', '4155551000'));
        empList.add(new Employee(105,'Mario Ruiz', '4155551099'));
        
        // Sort using the custom compareTo() method
        empList.sort();
        
        // Write list contents to the debug log
        System.debug(empList);
        
        // Verify list sort order.
        Assert.areEqual('Caragh Smith', empList[0].Name);
        Assert.areEqual('Joe Smith', empList[1].Name); 
        Assert.areEqual('J. Smith', empList[2].Name);
        Assert.areEqual('Mario Ruiz', empList[3].Name);
    }
}
```

