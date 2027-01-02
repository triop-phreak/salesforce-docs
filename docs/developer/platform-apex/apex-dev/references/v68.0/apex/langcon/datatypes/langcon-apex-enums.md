---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e5f8bb3bfaf267d0dc01bcd75bb0346a5854fcf1be9582cea9a3a979e7fe28a
title: Enums
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/datatypes/langcon-apex-enums.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-enums.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 825222b16bcd292fcaa2e8ca2cf5cce8072c812b5c573cecd8951ea03702024e
products:
  - Salesforce Platform
---

# Enums

An enum is an abstract data type with values that each take on exactly one of a finite set of identifiers that you specify. Enums are typically used to define a set of possible values that don’t otherwise have a numerical order. Typical examples include the suit of a card, or a particular season of the year.

Although each value corresponds to a distinct integer value, the enum hides this implementation. Hiding the implementation prevents any possible misuse of the values to perform arithmetic and so on. After you create an enum, variables, method arguments, and return types can be declared of that type.

**note:** Unlike Java, the enum type itself has no constructor syntax.

To define an enum, use the `enum` keyword in your declaration and use curly braces to demarcate the list of possible values. For example, the following code creates an enum called `Season`:



```apex
public enum Season {WINTER, SPRING, SUMMER, FALL}
```

By creating the enum `Season`, you have also created a new data type called `Season`. You can use this new data type as you would any other data type. For example:



```apex
Season southernHemisphereSeason = Season.WINTER;

public Season getSouthernHemisphereSeason(Season northernHemisphereSeason) {

    if (northernHemisphereSeason == Season.SUMMER) return southernHemisphereSeason;
     //...
}
```

You can also define a class as an enum. When you create an enum class, do not use the `class` keyword in the definition.



```apex
public enum MyEnumClass { X, Y }
```

You can use an enum in any place you can use another data type name. If you define a variable whose type is an enum, any object you assign to it must be an instance of that enum class.

Any `webservice` method can use enum types as part of their signature. In this case, the associated WSDL file includes definitions for the enum and its values, which the API client can use.

Apex provides the following system-defined enums:

- `System.StatusCode`


    {% future %}

    ```apex
    system.statuscode, values, [], list<system.statuscode>
    ```

    {% endfuture %}

    This enum corresponds to the API error code that is exposed in the WSDL document for all API operations. For example:

    
    ```apex
    StatusCode.CANNOT_INSERT_UPDATE_ACTIVATE_ENTITY
    StatusCode.INSUFFICIENT_ACCESS_ON_CROSS_REFERENCE_ENTITY
    ```

    The full list of status codes is available in the WSDL file for your organization. For more information about accessing the WSDL file for your organization, see *Downloading Salesforce WSDLs and Client Authentication Certificates* in Salesforce Help.

- `System.XmlTag`


    {% future %}

    ```apex
    system.xmltag, values, [], list<system.xmltag>
    ```

    {% endfuture %}

    :

    This enum returns a list of XML tags used for parsing the result XML from a `webservice` method. For more information, see [XmlStreamReader Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_xml_XmlStream_reader.htm).

- `System.ApplicationReadWriteMode`


    {% future %}

    ```apex
    system.applicationreadwritemode, values, [], list<system.applicationreadwritemode>
    ```

    {% endfuture %}

    : This enum indicates if an organization is in 5 Minute Upgrade read-only mode during Salesforce upgrades and downtimes. For more information, see [System.getApplicationReadWriteMode()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_system.htm#apex_System_System_getApplicationReadWriteMode).

- `System.LoggingLevel`


    {% future %}

    ```apex
    system.logginglevel, values, [], list<system.logginglevel>
    ```

    {% endfuture %}

    :

    This enum is used with the `system.debug` method, to specify the log level for all `debug` calls. For more information, see [System Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_system.htm).

- `System.RoundingMode`


    {% future %}

    ```apex
    system.roundingmode, values, [], list<system.roundingmode>
    ```

    {% endfuture %}

    :

    This enum is used by methods that perform mathematical operations to specify the rounding behavior for the operation. Typical examples are the Decimal `divide` method and the Double `round` method. For more information, see [Rounding Mode](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm).

- `System.SoapType`


    {% future %}

    ```apex
    system.soaptype, values, [], list<system.soaptype>
    ```

    {% endfuture %}

    :

    This enum is returned by the field describe result `getSoapType` method. For more information, see [SOAPType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_SOAPType.htm).

- `System.DisplayType`


    {% future %}

    ```apex
    system.displaytype, values, [], list<system.displaytype>
    ```

    {% endfuture %}

    :

    This enum is returned by the field describe result `getType` method. For more information, see [DisplayType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Schema_DisplayType.htm).

- `System.JSONToken`


    {% future %}

    ```apex
    system.jsontoken, values, [], list<system.jsontoken>
    ```

    {% endfuture %}

    :

    This enum is used for parsing JSON content. For more information, see [JsonToken Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_System_JsonToken.htm).

- `ApexPages.Severity`


    {% future %}

    ```apex
    apexpages.severity, values, [], list<apexpages.severity>
    ```

    {% endfuture %}

    :

    This enum specifies the severity of a Visualforce message. For more information, see [ApexPages.Severity Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_pages_message.htm).

- `Dom.XmlNodeType`


    {% future %}

    ```apex
    dom.xmlnodetype, values, [], list<dom.xmlnodetype>
    ```

    {% endfuture %}

    :

    This enum specifies the node type in a DOM document.

**note:** System-defined enums cannot be used in Web service methods.

All enum values, including system enums, have common methods associated with them. For more information, see [Enum Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_enum.htm).

You cannot add user-defined methods to enum values.
