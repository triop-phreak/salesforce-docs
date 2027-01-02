---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5189ec80f192f8af0291d7147ed66a3b4afcff52546937003f6ca13eaf9230d3
title: Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/langcon-apex-variables.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef90a7d311bcfaec77a6c230ef9239c018ccf19982d2ebcd81c0c9d7933666ec
products:
  - Salesforce Platform
---

# Variables

Local variables are declared with Java-style syntax.

For example:



```apex
Integer i = 0;
String str;
List<String> strList;
Set<String> s;
Map<ID, String> m;
```

As with Java, multiple variables can be declared and initialized in a single statement, using comma separation. For example:



```apex
Integer i, j, k;
```

## Variable Naming Rules

When naming variables, follow these rules.

- Variable names are case-insensitive.
- Variable names can contain only letters (A-Z or a-z), numbers (0-9), and underscores (\_). Spaces and other special characters, including dollar signs (\$) and hyphens (-), aren’t allowed.
- Variable names must begin with a letter (A-Z or a-z). Names can’t begin with a number (0-9) or an underscore (\_).
- Variable names can’t end with an underscore (\_).
- Varable names can’t contain consecutive underscores (\_ \_).
- [Reserved keywords](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_reserved_words.htm) can’t be used as variable names.
- Variable names can have a maximum length of 255 characters.
- Salesforce doesn't recommend sharing the same name between a variable and either its class or a method in its class, although it is permitted to do so.

## Null Variables and Initial Values

If you declare a variable and don't initialize it with a value, it will be `null`. In essence, `null` means the absence of a value. You can also assign `null` to any variable declared with a primitive type. For example, both of these statements result in a variable set to `null`:



```apex
Boolean x = null;
Decimal d;
```

Many instance methods on the data type will fail if the variable is `null`. In this example, the second statement generates an exception (`NullPointerException`)



```apex
Date d;
d.addDays(2);
```

All variables are initialized to `null` if they aren’t assigned a value. For instance, in the following example, `i`, and `k` are assigned values, while the integer variable `j` and the boolean variable `b` are set to `null` because they aren’t explicitly initialized.



```apex
Integer i = 0, j, k = 1;
Boolean b;
```

**note:** A common pitfall is to assume that an uninitialized boolean variable is initialized to `false` by the system. This isn’t the case. Like all other variables, boolean variables are null if not assigned a value explicitly.

## Variable Scope

Variables can be defined at any point in a block, and take on scope from that point forward. Sub-blocks can’t redefine a variable name that has already been used in a parent block, but parallel blocks can reuse a variable name. For example:



```apex
Integer i;
{
   // Integer i;  This declaration is not allowed
}

for (Integer j = 0; j < 10; j++);
for (Integer j = 0; j < 10; j++);

```

## Case Sensitivity

To avoid confusion with case-insensitive SOQL and SOSL queries, Apex is also case-insensitive. This means:

- Variable and method names are case-insensitive. For example:

  

  ```apex
  Integer I;
  //Integer i;
  ```

- References to object and field names are case-insensitive. For example:

  

  ```apex
  Account a1;
  ACCOUNT a2;
  ```

- SOQL and SOSL statements are case- insensitive. For example:

  

  ```apex
  Account[] accts = [sELect ID From ACCouNT where nAme = 'fred' ];
  ```

**note:** You’ll learn more about sObjects, SOQL, and SOSL later in this guide.

Also note that Apex uses the same filtering semantics as SOQL, which is the basis for comparisons in the SOAP API and the Salesforce user interface. The use of these semantics can lead to some interesting behavior. For example, if an end-user generates a report based on a filter for values that come before 'm' in the alphabet (that is, values \< 'm'), null fields are returned in the result. The rationale for this behavior is that users typically think of a field without a value as just a space character, rather than its actual `null` value. Consequently, in Apex, the following expressions all evaluate to `true`:



```apex
String s;
Assert.isTrue('a' == 'A');
Assert.isTrue(s < 'b');
Assert.isTrue(!(s > 'b'));
```

**note:** Although `s < 'b'` evaluates to `true` in the example above, `'b.'compareTo(s)` generates an error because you’re trying to compare a letter to a `null` value.

**See Also**

- [Naming Conventions](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-naming-conventions.md)
