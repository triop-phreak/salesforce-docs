---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e63ea81a2aa40dc3d43c98e92bc5b6aab1468671d58cded26646ed6bd815d9a
title: ApexDoc Comment Structure and Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/doc/apex-doc-format.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-format.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b997aff8ae362a878973cd1d021ce6f9202d6841c4b97079fe687ecfc141eb7
products:
  - Salesforce Platform
---

# ApexDoc Comment Structure and Tags

To promote consistency and parsability, ApexDoc comments have a defined structure and syntax. Each ApexDoc comment consists of a main description and a set of block and inline tags that provide information about the documented code element.

**important:** Although the Apex compiler enforces existing [Apex comment syntax](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-comments.md), it doesn’t enforce the ApexDoc syntax or check comment accuracy in relation to corresponding Apex code.

## Basic Comment Format

ApexDoc comments are distinguished from [other Apex comments](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-comments.md) by their starting delimiter. Whereas other multiline comments demarcate the beginning and end of the comment block with `/*` and `*/`, ApexDoc comments begin with /\*\* and end with \*/.

An ApexDoc comment immediately precedes the class, interface, enum, method, constructor, or property declaration that it documents. No other code or comments are between the ApexDoc comment block and the element that it describes.

If an ApexDoc comment spans multiple lines, each subsequent line begins with an asterisk (`*`). Documentation parsers ignore the leading asterisk and any whitespace that precedes it on the line.



```apex
/**
 * This is a simple ApexDoc comment.
 */
public with sharing class MyClass {
    //...
}

```

## Main Description

The main description is the first block of text within an ApexDoc comment. It doesn’t have an explicit tag. It provides a concise summary of the documented element.

In the main description, first include a one-sentence summary of the element. Documentation generation tools often extract this first sentence to use in summary tables or indexes. End the summary sentence with a period.

After the summary sentence, include any additional context about the element. For example, explain pre- or post-conditions, link to relevant documents, or describe variable constraints.

## Block and Inline Tags

Block tags and inline tags provide structured information about the element.

Use block tags after the main description of the ApexDoc comment. Block tags begin with the `@` symbol followed by the tag name, such as `@param`, `@return`, and `@author`. Each block tag appears on a new line, and the information associated with a block tag follows the tag name on the same line or subsequent lines.

Use inline tags within the main description or within the description of a block tag. Inline tags also begin with the `@` symbol followed by the tag name, but the tags are enclosed in curly braces (`{@...}`).

This table provides a comprehensive ApexDoc tag reference. For usage examples of each tag, see the examples following this table.

| Tag                                  | Applicable Apex Elements                           | Description and Example                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@author`_value_                     | Class, Interface, Enum                             | Specifies the author or authors of the element code. Multiple `@author` tags are allowed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@deprecated`_description_           | All                                                | Marks an element as deprecated. In the tag description, provide a reason and an alternative.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `@example`_example_                  | All                                                | Provides a usage example. The example is formatted as code if the `{@code … }` inline tag is used.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@group`_groupName_                  | Class, Interface, Enum, Method, Property, Variable | Specifies the element’s group in documentation. Grouping elements is useful for generated documentation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@param`_paramName_                  | Method, Constructor                                | Describes a method or constructor parameter. It must match the parameter order and name.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@return`_description_               | Method                                             | Describes the return value of a method. Don’t use the `@return` tag for void methods or constructors.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@see`_reference_                    | All                                                | Adds a reference in the See Also section of the documentation.<br/> The `@see` tag allows these syntaxes.<br/> <ul><li>`@see`_class_`#`_member_</li><li>`@see "`_text-string_`"`</li><li>`@see <a href="https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/%60_URL_%60">`_label_`</a>`</li></ul> <br/>For the `@see`_class_`#`_member_ syntax:<br/> _class_—The fully-qualified name of the class or interface that you want to link to.<br/> _#member_—The specific member within a class that you want to link to. For example,<br/> <ul><li>For fields or properties, use `#`_fieldName_.</li><li>For constructors, use `#`_ClassName_`(`_parameterTypes_`)`.</li><li>For methods, use `#`_methodName_`(`_parameterTypes_`)`. The _parameterTypes_ are important to distinguish overloaded methods. Use the fully-qualified name for the parameter types if they’re from a different package.</li></ul>                                                                                                           |
| `@since`_value_                      | All                                                | Indicates the version or date that the element was introduced. This tag is particularly useful for package authors.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@throws`_exceptionType description_ | Method, Constructor                                | Documents an exception that can be thrown, where `exceptionType` and `description` are placeholder values.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@version`_value_                    | Class, Interface, Enum                             | Specifies the version of the element.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `{@code`_text_`}`                    | ApexDoc comment                                    | Formats comment text as inline code.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `{@hidden`_text_`}`                  | All                                                | Prevents an element from appearing in generated docs.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `{@link`_reference_`}`               | ApexDoc comment                                    | Creates an inline link to another element, where `reference` is a placeholder value.<br/>The `@link` tag allows these syntaxes, where `class`, `member`, `text-string`, `URL`, and `label` are placeholder values.<br/><ul><li>`@link`_class_`#`_member_</li><li>`@link "`_text-string_`"`</li><li>`@link <a href="https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/%60_URL_%60">`_label_`</a>`</li></ul><br/>For the `@link`_class_`#`_member syntax_:<br/>_class_—The fully-qualified name of the class or interface that you want to link to.<br/>`#`_member_—The specific member within a class that you want to link to. For example,<br/><ul><li>For fields or properties, use `#`_fieldName_.</li><li>For constructors, use `#`_ClassName_`(`_parameterTypes_`)`.</li><li>For methods, use `#`_methodName_`(`_parameterTypes_`)`. The _parameterTypes_ are important to distinguish overloaded methods. Use the fully-qualified name for the parameter types if they’re from a different package.</li></ul> |
| `{@literal`_text_`}`                 | ApexDoc comment                                    | Shows text literally without HTML tag interpretation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

## Example: @author tag



```apex
* @author Marie Hill
* @author Ben Stuar
```

## Example: @deprecated tag



```apex
* @deprecated in 1.3.2.
* Use {@link #newFieldName} instead.
```

## Example: @example tag with {@code}



```apex
 * @example
 * {@code
 * Account a;
 * try {
 *  a = new AccountManager().createAccount('Acme', 'Agriculture');
 * } catch (AccountManager.AccountException caught) {
 *   LOGGER.log(caught);
 *   // further exception handling
 * }
 * }
```

## Example: @group tag



```apex
* @group Account
```

## Example: @param tag



```apex
* @param accountName The desired name for the new
* account. Cannot be null or empty.
```

## Example: @return tag



```apex
* @return The newly created Account sObject with its
* ID populated.
```

## Example: @see tag



```apex
* @see GeolocationService#GeocodingException
```

## Example: @since tag



```apex
* @since 0.1.0
```

## Example: @throws tag



```apex
* @throws AccountManager.AccountException if
* accountName is invalid or if DML operation fails.
```

## Example: @version tag



```apex
* @version 0.2.0
```

## Example: {@code} inline tag



```apex
 * {@code
 * Account a;
 * try {
 *  a = new AccountManager().createAccount('Acme', 'Agriculture');
 * } catch (AccountManager.AccountException caught) {
 *   LOGGER.log(caught);
 *   // further exception handling
 * }
 * }
```

## Example: {@hidden} tag



```apex
* {@hidden NOTE TO MAINTAINERS: Update this method
* if new security threats are identified.
* The current regex is designed to handle common XSS
* patterns but may not be exhaustive.
* The last major update was in v2.1.}
```

## Example: {@link} tag



```apex
 * Populated after using the {@link AccountService}.
```

## Example: {@literal} tag



```apex
* This string might contain malicious or unexpected characters,
 * like a {@literal <script>} tag or a backslash {@literal \}.
```

**See Also**

- [Document Apex Constructs and Features](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-constructs.md)
- [ApexDoc Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-examples.md)
