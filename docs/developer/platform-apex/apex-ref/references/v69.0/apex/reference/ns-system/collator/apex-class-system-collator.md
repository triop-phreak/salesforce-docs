---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 285da18e1e992d9a1018a40c4b51d81fa7ce29ec5b0b51dd76925f7e3f706b71
title: Collator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/collator/apex-class-system-collator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-collator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40d2eb5c95d69cd6de9accefd5faf57433c5632a5ab23b2bc905aeafaa0747fe
products:
  - Salesforce Platform
---

# Collator Class

Contains methods to get locale-specific instances that can be used for comparisons and sorting. Use the `getInstance()` method to obtain the Collator instance for a given locale and pass the Collator as the Comparator parameter to the `list.sort()` method.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Because locale-sensitive sorting can produce different results depending on the user running the code, avoid using it in triggers or in code that expects a particular sort order.

## Example

This example performs a default list sort and then uses Collator to sort based on the user locale.


```apex
@IsTest
    static void userLocaleSort() {
        
        string userLocale = 'fr_FR';
        
        User u = new User(Alias = 'standt', Email='standarduser@testorg.com',
        EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',
        LocaleSidKey=userLocale, TimeZoneSidKey='America/Los_Angeles',
        ProfileId = [SELECT Id FROM Profile WHERE Name='Standard User' WITH USER_MODE].Id,
        UserName='standarduser' + DateTime.now().getTime() + '@testorg.com');
       
        System.runAs(u) {
           
            List<String> shoppingList = new List<String> {
                'épaule désosé Agneau',
                'Juice',
                'à la mélasse Galette 5 kg',
                'Bread',
                'Grocery'
            };
            
            // Default sort
            shoppingList.sort();
            Assert.areEqual('Bread', shoppingList[0]);
            
            // Sort based on user Locale
            Collator myCollator = Collator.getInstance();
            shoppingList.sort(myCollator);
            Assert.areEqual('à la mélasse Galette 5 kg', shoppingList[0]);
            Assert.areEqual('Bread', shoppingList[1]);
            Assert.areEqual('épaule désosé Agneau', shoppingList[2]);
            Assert.areEqual('Grocery', shoppingList[3]);
            Assert.areEqual('Juice', shoppingList[4]);
        }
    }
```

-   **[Collator Methods](#collator-methods)**  


## Collator Methods

The following are methods for `Collator`.

-   **[compare(source, target)](#comparesource-target)**  


    Perform string comparisons for a given locale.

-   **[getInstance()](#getinstance)**  


    Gets the Collator instance for the current user’s locale.


### `compare(source, target)`

Perform string comparisons for a given locale.

#### Signature

`public Integer compare(String source, String target)`



#### Parameters

-   **_source_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_target_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getInstance()`

Gets the Collator instance for the current user’s locale.

#### Signature

`public static System.Collator getInstance()`



#### Return Value

Type: [Collator Class](#collator-class)

