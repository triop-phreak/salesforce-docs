---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ced2ea76f72a37e834901ddbf4d8a28e4267763a26d09cee5d1db764ed9416ff
title: Null Coalescing Operator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/langcon-apex-nullcoalescingoperator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-nullcoalescingoperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b05897c20bd1fe904011a382d38bf16dd3bb2cc0669a1f51c58a5880c9aa798
products:
  - Salesforce Platform
---

# Null Coalescing Operator

The `??` operator returns its right-hand side operand when its left-hand side operand is null. Similar to the safe navigation operator (`?.`), the null coalescing operator (`??`) replaces verbose and explicit checks for null references in code.

The null coalescing operator is a binary operator in the form `a ?? b`, using `a` and `b` placeholder values. The operator returns `a` if _a_ isn’t null, and otherwise returns _b_. The operator is left-associative. The left-hand operand is evaluated only one time. The right-hand operand is evaluated only if the left-hand operand is null.

You must ensure type compatibility between the operands. For example, in the expression: `objectZ result = objectA ?? objectB`, both _objectA_ and _objectB_ must be instances of `objectZ` to avoid a compile-time error.

Here’s a comparison that illustrates the operator usage. Before the Null Coalescing Operator, you used:



```apex
Integer notNullReturnValue = (anInteger != null) ? anInteger : 100;
```

With the Null Coalescing Operator, use:



```apex
Integer notNullReturnValue = anInteger ?? 100;
```

While using the null coalescing operator, always keep operator precedence in mind. In some cases, using parentheses is necessary to obtain the desired results. For example, the expression `top ?? 100 - bottom ?? 0` evaluates to `top ?? (100 - bottom ?? 0)` and not to `(top ?? 100) - (bottom ?? 0)`.

Apex supports assignment of a single resultant record from a SOQL query, but throws an exception if there are no rows returned by the query. The null coalescing operator can be used to gracefully deal with the case where the query doesn’t return any rows. If a SOQL query is used as the left-hand operand of the operator and rows are returned, then the null coalescing operator returns the query results. If no rows are returned, the null coalescing operator returns the right-hand operand.

**warning:** Salesforce recommends against using multiple SOQL queries in a single statement that also uses the null coalescing operator.

These examples work with Account objects.



```apex
Account defaultAccount = new Account(name = 'Acme');
// Left operand SOQL is empty, return defaultAccount from right operand:
Account a = [SELECT Id FROM Account
    WHERE Id = '001XXXXXXXXXXX1' WITH USER_MODE] ?? defaultAccount;
Assert.areEqual(defaultAccount, a);


```



```apex

// If there isn't a matching Account or the Billing City is null, replace the value
string city = [Select BillingCity
    From Account
    Where Id = '001XXXXXXXXXXX1' WITH USER_MODE]?.BillingCity;
System.debug('Matches count: ' + city?.countMatches('San Francisco') ?? 0 );
```

## Usage

There are some restrictions on using the null coalescing operator.

- You can’t use the null coalescing operator as the left side of an assignment operator in an assignment.

  - `a??b = 42;// This is not a valid assignment`
  - `a??b++; // This is not a valid assignment`

- SOQL bind expressions don’t support the null coalescing operator.

  

  ```apex
  public with sharing class X {
      public String query = 'xyz';
  }
  X x = new X();
  List<Account> accounts = [SELECT Name FROM Account WHERE Name = :X??query WITH USER_MODE]
  List<List<SObject>> moreAccounts = [FIND :X??query IN ALL FIELDS
      RETURNING Account(Name)];
  ```

**See Also**

- [Operator Precedence](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-operators-precedence.md)
- [Using SOQL Queries That Return One Record](https://developer.salesforce.com/docs/platform/apex-dev/references/data/soql/langcon-apex-soql-single-row.md)
