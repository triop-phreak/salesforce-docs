---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2730ae5db7dcee45fdf26ac1cb109ed3b4cb2015e1b530f4fcc42fb3446cc4d
title: Assert Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/assert/apex-class-system-assert.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-assert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fe73bb429463f5b57e8b085720972df1f199c1c86cb5fb7bacaa57d342085e2
products:
  - Salesforce Platform
---

# Assert Class

Contains methods to assert various conditions with test methods, such as whether two values are the same, a condition is true, or a variable is null.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Assert Methods

The following are methods for `Assert`.

-   **[areEqual(expected, actual, msg)](#areequalexpected-actual-msg)**  


    Asserts that the first two arguments are the same.

-   **[areEqual(expected, actual)](#areequalexpected-actual)**  


    Asserts that the two arguments are the same.

-   **[areNotEqual(notExpected, actual, msg)](#arenotequalnotexpected-actual-msg)**  


    Asserts that the first two arguments aren’t the same.

-   **[areNotEqual(notExpected, actual)](#arenotequalnotexpected-actual)**  


    Asserts that the two arguments aren’t the same.

-   **[fail(msg)](#failmsg)**  


    Immediately return a fatal error that causes code execution to halt.

-   **[fail()](#fail)**  


    Immediately return a fatal error that causes code execution to halt.

-   **[isFalse(condition, msg)](#isfalsecondition-msg)**  


    Asserts that the specified condition is `false`.

-   **[isFalse(condition)](#isfalsecondition)**  


    Asserts that the specified condition is `false`.

-   **[isInstanceOfType(instance, expectedType, msg)](#isinstanceoftypeinstance-expectedtype-msg)**  


    Asserts that the instance is of the specified type.

-   **[isInstanceOfType(instance, expectedType)](#isinstanceoftypeinstance-expectedtype)**  


    Asserts that the instance is of the specified type.

-   **[isNotInstanceOfType(instance, notExpectedType, msg)](#isnotinstanceoftypeinstance-notexpectedtype-msg)**  


    Asserts that the instance isn’t of the specified type.

-   **[isNotInstanceOfType(instance, notExpectedType)](#isnotinstanceoftypeinstance-notexpectedtype)**  


    Asserts that the instance isn’t of the specified type.

-   **[isNotNull(value, msg)](#isnotnullvalue-msg)**  


    Asserts that the value isn’t null.

-   **[isNotNull(value)](#isnotnullvalue)**  


    Asserts that the value isn’t null.

-   **[isNull(value, msg)](#isnullvalue-msg)**  


    Asserts that the value is null.

-   **[isNull(value)](#isnullvalue)**  


    Asserts that the value is null.

-   **[isTrue(condition, msg)](#istruecondition-msg)**  


    Asserts that the specified condition is `true`.

-   **[isTrue(condition)](#istruecondition)**  


    Asserts that the specified condition is `true`.


### areEqual(expected, actual, msg)

Asserts that the first two arguments are the same.

#### Signature

`public static void areEqual(Object expected, Object actual, String msg)`



#### Parameters

-   **_expected_**: Type: Object Expected value.
-   **_actual_**: Type: Object Actual value.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the first two arguments aren't the same, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String sub = 'abcde'.substring(2);
Assert.areEqual('cde', sub, 'Expected characters after first two'); // Succeeds
```

### areEqual(expected, actual)

Asserts that the two arguments are the same.

#### Signature

`public static void areEqual(Object expected, Object actual)`



#### Parameters

-   **_expected_**: Type: Object Expected value.
-   **_actual_**: Type: Object Actual value.

#### Return Value

Type: void

#### Usage

If the two arguments aren't the same, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String sub = 'abcde'.substring(2);
Assert.areEqual('cde', sub); // Succeeds
```

### areNotEqual(notExpected, actual, msg)

Asserts that the first two arguments aren’t the same.

#### Signature

`public static void areNotEqual(Object notExpected, Object actual, String msg)`



#### Parameters

-   **_notExpected_**: Type: Object Value that’s not expected.
-   **_actual_**: Type: Object Actual value.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the first two arguments are the same, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String sub = 'abcde'.substring(2);
Assert.areNotEqual('xyz', sub, 'Characters not expected after first two'); // Succeeds
```

### areNotEqual(notExpected, actual)

Asserts that the two arguments aren’t the same.

#### Signature

`public static void areNotEqual(Object notExpected, Object actual)`



#### Parameters

-   **_notExpected_**: Type: Object Value that’s not expected.
-   **_actual_**: Type: Object Actual value.

#### Return Value

Type: void

#### Usage

If the two arguments are the same, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String sub = 'abcde'.substring(2);
Assert.areNotEqual('xyz', sub); // Succeeds
```

### fail(msg)

Immediately return a fatal error that causes code execution to halt.

#### Signature

`public static void fail(String msg)`



#### Parameters

-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

Commonly used in a try/catch block test case where an exception is expected to be thrown. You can’t, however, catch the assertion failure in the try/catch block even though it’s logged as an exception.

#### Example


```apex
// test case where exception is expected
try {
    SomeClass.methodUnderTest();
    Assert.fail('DmlException Expected');
} catch (DmlException ex) {
    // Add assertions here about the expected exception
}
```

### fail()

Immediately return a fatal error that causes code execution to halt.

#### Signature

`public static void fail()`



#### Return Value

Type: void

#### Usage

Commonly used in a try/catch block test case where an exception is expected to be thrown. You can’t, however, catch the assertion failure in the try/catch block even though it’s logged as an exception.

#### Example


```apex
// test case where exception is expected
try {
    SomeClass.methodUnderTest();
    Assert.fail(); 
} catch (DmlException ex) {
    // Add assertions here about the expected exception
}
```

### isFalse(condition, msg)

Asserts that the specified condition is `false`.

#### Signature

`public static void isFalse(Boolean condition, String msg)`



#### Parameters

-   **_condition_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Condition you’re checking to determine if it’s `false`.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the condition is `true`, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Boolean containsCode = 'Salesforce'.contains('code');
Assert.isFalse(containsCode, 'No code'); // Assertion succeeds
```

### isFalse(condition)

Asserts that the specified condition is `false`.

#### Signature

`public static void isFalse(Boolean condition)`



#### Parameters

-   **_condition_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Condition you’re checking to determine if it’s `false`.

#### Return Value

Type: void

#### Usage

If the condition is `true`, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Boolean containsCode = 'Salesforce'.contains('code');
Assert.isFalse(containsCode); // Assertion succeeds
```

### isInstanceOfType(instance, expectedType, msg)

Asserts that the instance is of the specified type.

#### Signature

`public static void isInstanceOfType(Object instance, System.Type expectedType, String msg)`



#### Parameters

-   **_instance_**: Type: Object Instance whose type you're checking.
-   **_expectedType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) Expected type.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the instance isn't of the specified type, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Account o = new Account();
Assert.isInstanceOfType(o, Account.class); // Succeeds
```

### isInstanceOfType(instance, expectedType)

Asserts that the instance is of the specified type.

#### Signature

`public static void isInstanceOfType(Object instance, System.Type expectedType)`



#### Parameters

-   **_instance_**: Type: Object Instance whose type you're checking.
-   **_expectedType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) Expected type.

#### Return Value

Type: void

#### Usage

If the instance isn't of the specified type, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Account o = new Account();
Assert.isInstanceOfType(o, Account.class); // Succeeds
```


```apex
Account o = new Account();
Assert.isInstanceOfType(o, Account.class, 'Expected type.'); // Succeeds
```

### isNotInstanceOfType(instance, notExpectedType, msg)

Asserts that the instance isn’t of the specified type.

#### Signature

`public static void isNotInstanceOfType(Object instance, System.Type notExpectedType, String msg)`



#### Parameters

-   **_instance_**: Type: Object Instance whose type you're checking.
-   **_notExpectedType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) Type that's not expected.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the instance is of the specified type, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Contact con = new Contact();
Assert.isNotInstanceOfType(con, Account.class, 'Not expected type'); // Succeeds
```

### isNotInstanceOfType(instance, notExpectedType)

Asserts that the instance isn’t of the specified type.

#### Signature

`public static void isNotInstanceOfType(Object instance, System.Type notExpectedType)`



#### Parameters

-   **_instance_**: Type: Object Instance whose type you're checking.
-   **_notExpectedType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) Type that's not expected.

#### Return Value

Type: void

#### Usage

If the instance is of the specified type, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Contact con = new Contact();
Assert.isNotInstanceOfType(con, Account.class); // Succeeds
```

### isNotNull(value, msg)

Asserts that the value isn’t null.

#### Signature

`public static void isNotNull(Object value, String msg)`



#### Parameters

-   **_value_**: Type: Object Value you’re checking to determine if it’s not null.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the value is null, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String myString = 'value'; 
Assert.isNotNull(myString, 'myString should not be null'); // Succeeds
```

### isNotNull(value)

Asserts that the value isn’t null.

#### Signature

`public static void isNotNull(Object value)`



#### Parameters

-   **_value_**: Type: Object Value you’re checking to determine if it’s not null.

#### Return Value

Type: void

#### Usage

If the value is null, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String myString = 'value'; 
Assert.isNotNull(myString); // Succeeds
```

### isNull(value, msg)

Asserts that the value is null.

#### Signature

`public static void isNull(Object value, String msg)`



#### Parameters

-   **_value_**: Type: Object Value you’re checking to determine if it’s null.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the value isn't null, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String myString = null; 
Assert.isNull(myString, 'String should be null'); // Succeeds
```

### isNull(value)

Asserts that the value is null.

#### Signature

`public static void isNull(Object value)`



#### Parameters

-   **_value_**: Type: Object Value you’re checking to determine if it’s null.

#### Return Value

Type: void

#### Usage

If the value isn't null, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
String myString = null; 
Assert.isNull(myString); // Succeeds
```

### isTrue(condition, msg)

Asserts that the specified condition is `true`.

#### Signature

`public static void isTrue(Boolean condition, String msg)`



#### Parameters

-   **_condition_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Condition you’re checking to determine if it’s `true`.
-   **_msg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) (Optional) Custom message returned as part of the error message.

#### Return Value

Type: void

#### Usage

If the specified condition is `false`, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Boolean containsForce = 'Salesforce'.contains('force');
Assert.isTrue(containsForce, 'Contains force'); // Assertion succeeds
```

### isTrue(condition)

Asserts that the specified condition is `true`.

#### Signature

`public static void isTrue(Boolean condition)`



#### Parameters

-   **_condition_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Condition you’re checking to determine if it’s `true`.

#### Return Value

Type: void

#### Usage

If the specified condition is `false`, a fatal error is returned that causes code execution to halt.

You can’t catch an assertion failure using a try/catch block even though it’s logged as an exception.

#### Example


```apex
Boolean containsForce = 'Salesforce'.contains('force');
Assert.isTrue(containsForce); // Assertion succeeds
```

