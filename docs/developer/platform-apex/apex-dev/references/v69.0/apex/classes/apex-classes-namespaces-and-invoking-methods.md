---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5de66708cdbd56dd877559bd8c1ba9bf5d0d55eac0ca63f8e2a7b8c8628eab22
title: Using the System Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-namespaces-and-invoking-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespaces-and-invoking-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09bd5abe5616c59a0fb86084ae304caedb38e275a78ca512794bb9ba97ad903a
products:
  - Salesforce Platform
---

# Using the System Namespace

The `System` namespace is the default namespace in Apex. This means that you can omit the namespace when creating a new instance of a system class or when calling a system method. For example, because the built-in URL class is in the `System` namespace, both of these statements to create an instance of the `URL` class are equivalent. _MyDomainName_ is a placeholder value.



```apex
System.URL url1 = new System.URL('https://MyDomainName.my.salesforce.com/');

```

And:



```apex
URL url1 = new URL('https://MyDomainName.my.salesforce.com/');

```

Similarly, to call a static method on the `URL` class, you can write either of the following:



```apex
System.URL.getCurrentRequestUrl();
```

Or:



```apex
URL.getCurrentRequestUrl();
```

**note:** In addition to the `System` namespace, there is a built-in `System` class in the `System` namespace, which provides methods like `assertEquals` and `debug`. Don’t get confused by the fact that both the namespace and the class have the same name in this case. The `System.debug('debug message');` and `System.System.debug('debug message');` statements are equivalent.

## Using the System Namespace for Disambiguation

It is easier to not include the `System` namespace when calling static methods of system classes, but there are situations where you must include the `System` namespace to differentiate the built-in Apex classes from custom Apex classes with the same name. If your organization contains Apex classes that you’ve defined with the same name as a built-in class, the Apex runtime defaults to your custom class and calls the methods in your class. Let’s take a look at the following example.

Create this custom Apex class:



```apex
public with sharing class Database {
    public static String query() {
       return 'wherefore art thou namespace?';
    }
}
```

Execute this statement in the Developer Console:



```apex
sObject[] acct = Database.query('SELECT Name FROM Account LIMIT 1', AccessLevel.USER_MODE);
System.debug(acct[0].get('Name'));
```

When the `Database.query` statement executes, Apex looks up the query method on the custom `Database` class first. However, the query method in this class doesn’t take any parameters and no match is found, hence you get an error. The custom `Database` class overrides the built-in `Database` class in the `System` namespace. To solve this problem, add the `System` namespace prefix to the class name to explicitly instruct the Apex runtime to call the query method on the built-in Database class in the `System` namespace:



```apex
sObject[] acct = System.Database.query('SELECT Name FROM Account LIMIT 1', AccessLevel.USER_MODE);
System.debug(acct[0].get('Name'));
```

**See Also**

- [Using the Schema Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-schema-namespace-using.md)
