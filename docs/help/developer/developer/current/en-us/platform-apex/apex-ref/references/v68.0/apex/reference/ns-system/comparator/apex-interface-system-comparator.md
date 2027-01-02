---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca3e7c5d46023257ee77e5f5c4db8b75d6ffc6c49bac6eeb472d1ef54af2c557
title: Comparator Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/comparator/apex-interface-system-comparator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-comparator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90135c3d64647151b48c95453b7dd09436dc91b662a19598c6268ee21e8b810c
products:
  - Salesforce Platform
---

# Comparator Interface

Implement different sort orders with the Comparator interface’s `compare()` method, and pass the Comparator as a parameter to `List.sort()`. Your implementation must explicitly handle null inputs in the `compare()` method to avoid a null pointer exception.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[Comparator Methods](#comparator-methods)**  

-   **[Comparator Example Implementation](#comparator-example-implementation)**  


    Use the Comparator interface to impose different kinds of sorting.


## Comparator Methods

The following are methods for `Comparator`.

-   **[compare(var1, var2)](#comparevar1-var2)**  


    Compares the two arguments and returns a negative integer, zero, or a positive integer depending on whether the first argument is less than, equal to, or greater than the second argument.


### `compare(var1, var2)`

Compares the two arguments and returns a negative integer, zero, or a positive integer depending on whether the first argument is less than, equal to, or greater than the second argument.

#### Signature

`public Integer compare(T var1, T var2)`



#### Parameters

-   **_var1_**: Type: T T - The type determined by the parameterized type of the Comparator. For example, if the class implements `Comparator<Account>` then _var1_ and _var2_ are of type Account .
-   **_var2_**: Type: T T - The type determined by the parameterized type of the Comparator. For example, if the class implements `Comparator<Account>` then _var1_ and _var2_ are of type Account .

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

## Comparator Example Implementation

Use the Comparator interface to impose different kinds of sorting.

This example implements two different ways of sorting employees.


```apex
public with sharing class Employee {

    private Long id;
    private String name;
    private Integer yearJoined;
    
    // Constructor
    public Employee(Long i, String n, Integer y) {
        id = i;
        name = n;
        yearJoined = y;
    }
    
    public String getName() { return name; }
    public Integer getYear() { return yearJoined; }
}
```


```apex
// Class to compare Employees by name
    public with sharing class NameCompare implements Comparator<Employee> {
        public Integer compare(Employee e1, Employee e2) {
            if(e1?.getName() == null && e2?.getName() == null) {
                return 0;
            } else if(e1?.getName() == null) { 
                return -1; 
            } else if(e2?.getName() == null) {
                return 1;
            }        
            return e1.getName().compareTo(e2.getName());
            }
        }
```


```apex
// Class to compare Employees by year joined
    public with sharing class YearCompare implements Comparator<Employee> {
        public Integer compare(Employee e1, Employee e2) {
            // Guard against null operands for ‘<’ or ‘>’ operators because
            // they will always return false and produce inconsistent sorting
            Integer result;
            if(e1?.getYear() == null && e2?.getYear() == null) {
                result = 0;
            } else if(e1?.getYear() == null) { 
                  result = -1; 
            } else if(e2?.getYear() == null) {
                  result = 1;
            } else if (e1.getYear() < e2.getYear()) {
                  result = -1;
            } else if (e1.getYear() > e2.getYear()) {
                  result = 1;
            } else {
                  result = 0;  
            } 
        return result;
        }
    }

```

The following example tests the implementation:


```class
@IsTest
private with sharing class EmployeeSortingTest {
    @IsTest
    static void sortWithComparators() {        
        List<Employee> empList = new List<Employee>();
        empList.add(new Employee(101,'Joe Smith', 2020));
        empList.add(new Employee(102,'J. Smith', 2020));
        empList.add(new Employee(25,'Caragh Smith', 2021));
        empList.add(new Employee(105,'Mario Ruiz', 2019));
        // Sort by name
        NameCompare nameCompare = new NameCompare();
        empList.sort(nameCompare);
        // Expected order: Caragh Smith, J. Smith, Joe Smith, Mario Ruiz
        Assert.areEqual('Caragh Smith', empList.get(0).getName());
        
        // Sort by year joined
        YearCompare yearCompare = new YearCompare();
        empList.sort(yearCompare);
        // Expected order: Mario Ruiz, J. Smith, Joe Smith, Caragh Smith
        Assert.areEqual('Mario Ruiz', empList.get(0).getName());
    }
}

```

