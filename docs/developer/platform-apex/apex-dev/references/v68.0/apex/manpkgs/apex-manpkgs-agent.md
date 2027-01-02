---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00e70b11a8982c9553765f94a80fc3214a679c92cacea2e3e1a86ff08d27ffb7
title: Design Managed Apex for Agentforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/manpkgs/apex-manpkgs-agent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3f276073034594f8fe0f9b30818f76036533e1a28fc5ac7b3ea70c20e7987c7
products:
  - Salesforce Platform
---

# Design Managed Apex for Agentforce

As an independent software vendor (ISV) developer, you can build custom agent actions using Apex and distribute them in managed packages. To ensure that subscriber admins can declaratively configure your Apex agent actions and that Agentforce can invoke the actions at run time, follow these requirements and recommendations.

## Use Global Apex

For Agentforce to use Apex [agent actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5) in managed packages, these Apex members must have the [`global` access modifier](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-access-modifiers.md).

- The Apex class containing the [`@InvocableMethod`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablemethod.md) that defines the agent action.
- The input wrapper class that defines the parameters an admin can configure for the action, and the output wrapper class that defines the structured result returned to Agentforce.
- All [`@InvocableVariable`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablevariable.md) members within these input and output wrapper classes.
- Any custom Apex data types used as properties in your wrapper classes.

**important:** If any of these Apex members aren’t `global`, then the Apex agent action can’t be invoked by Agentforce at run time.

These Apex members must be `global` because Agentforce agents currently can’t be packaged directly, and therefore can’t have a namespace. By definition, this means that Apex agent actions don’t have access to non-`global` Apex, such as `public` Apex, that’s part of a managed package and does have a namespace.

Importantly, managed `global` Apex is subject to stricter manageability rules than managed non-`global` Apex. See the [Global Apex Manageability Rules](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md#global-apex-manageability-rules) section of [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md).

Although `global` Apex is required for any direct entry point to an agent action, delegate any business logic or heavy lifting to `public` classes and methods. See the [Delegate from Thin Global Entry Points](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md#delegate-from-thin-global-entry-points) section of [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md).

## Use @InvocableMethod to Define the Action

To define an Apex agent action, use the [`@InvocableMethod`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablemethod.md) annotation and follow these requirements.

- Your Apex method must be `global static`.
- Your Apex method must be annotated with `@InvocableMethod (label='`_Your Action Name_`' description='`_Clear, concise description of what the action does_`' category='`_Your ISV App Name_`')`.

  - Use clear and descriptive `label` and `description` modifiers. The Agentforce reasoning engine uses them to determine when to invoke the action. Subscriber admins configuring Agentforce also use them to help decide which [agent topics](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&type=5) to add the action to.
  - Use the `category` modifier to help organize actions. We recommend using your ISV app name.

**note:** Only one method in a class can have the `@InvocableMethod` annotation. Create a separate `global` Apex class for each agent action in your managed package.

## Structure Inputs and Outputs with Global Wrapper Classes

In addition to the requirements of using `global` Apex and the `@InvocableMethod` annotation, we also recommend using custom `global` classes to structure input and output parameters. By using parameter objects, you avoid changing the `global` method signature when you modify the parameters of the agent action. To learn how to use this pattern, see the [Use Parameter Objects for Global Method Inputs and Return Types](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md#use-parameter-objects-for-global-method-inputs-and-return-types) section of [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md). Then review these targeted guidelines to implement Apex agent actions using this pattern.

Because you can’t change managed `global` method signatures, make signatures flexible.

- Define `global` inner Apex classes to serve as containers for input and output parameters. These classes can be in the same top-level class as the invocable method.
- Annotate both input and output classes with `@JsonAccess(serializable='always' deserializable='always')`. The [@JsonAccess annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-jsonaccess.md) governs the serialization and deserialization of managed Apex. Because Agentforce serializes and deserializes complex Apex types from an unmanaged context at run time, both `@JsonAccess` parameters must be set to `'always'`.
- Within these input and output classes, declare `global` member variables annotated with `@InvocableVariable(label='`_User-Friendly Name_`' description='`_Description of this parameter_`' required=true/false)`.

  - Use clear and descriptive `label` and `description` modifiers, so that subscribers can configure the inputs declaratively, and Agentforce can understand the output.
  - Set the `required` modifier as `true` or `false` to specify whether the input is required for the agent action to run. This modifier also helps subscriber admins configure your actions.

- Define the invocable method to accept a `List` of its input class type, for example `List<MyInputAction> requests`.
- Define the invocable method to return a `List` of its output class type, for example `List<MyOutputAction> results`.

## Example Code for an Apex Agent Action

In this example, the `getCoordinates` method is defined as an `@InvocableMethod` so it can be invoked by Agentforce. The method accepts a list of `GeocodingRequest` objects and returns a corresponding list of `GeocodingResponse` objects. The input and output wrapper classes are both annotated with `@JsonAccess(serializable='always' deserializable='always')` so Agentforce can serialize and deserialize the objects from an unmanaged context. The properties of both wrapper classes are defined as `@InvocableVariable` so an admin can configure them declaratively. The `label` and `description` modifiers in both `@InvocableMethod` and `@InvocableVariable` are important because they help the Agentforce reasoning engine to understand how to use the action.



```apex
// --- ISV's Managed Package Code ---
// --- 1. The Global Entrypoint Class ---
// This class contains the @InvocableMethod and the input/output wrapper classes.
global with sharing class GeocodingAction {
    // This method is the thin, global entry point that delegates any business logic to a separate public class.
        @InvocableMethod(
            label='Get Coordinates for Address'
            description='Retrieves the latitude and longitude for a given street address.'
            category='My ISV App Name'
        )
        global static List<GeocodingResponse> getCoordinates(List<GeocodingRequest> requests) {
            // Delegate the entire list to the internal logic class to ensure
            // any callouts or DML can be performed in bulk.
                GeocodingLogic logic = new GeocodingLogic();
                return logic.performGeocoding(requests);
        }

        // --- Input Wrapper Inner Class ---
        // Defines the parameters an admin can configure for this action.
        @JsonAccess(serializable='always' deserializable='always')
        global with sharing class GeocodingRequest {
            @InvocableVariable(label='Street' required=true)
            global String street;

            @InvocableVariable(label='City' required=true)
            global String city;

            @InvocableVariable(label='State/Province' required=true)
            global String state;

            @InvocableVariable(label='Postal Code' required=true)
            global String postalCode;
        }

        // --- Output Wrapper Inner Class ---
        // Defines the structured result returned to Agentforce.
        @JsonAccess(serializable='always' deserializable='always')
        global with sharing class GeocodingResponse {
            @InvocableVariable(label='Was Successful')
            global Boolean isSuccess;

            @InvocableVariable(label='Latitude')
            global Decimal latitude;

            @InvocableVariable(label='Longitude')
            global Decimal longitude;

            @InvocableVariable(label='Error Message')
            global String errorMessage;
        }

    // Static factory methods for creating consistent results.
        public static GeocodingResponse success(Decimal lat, Decimal lon) {
            GeocodingResponse result = new GeocodingResponse();
            result.isSuccess = true;
            result.latitude = lat;
            result.longitude = lon;
            return result;
        }

        public static GeocodingResponse error(String message) {
            GeocodingResponse result = new GeocodingResponse();
            result.isSuccess = false;
            result.errorMessage = message;
            return result;
        }
}


// --- 2. The Internal Logic Class (Public, not Global) ---
// This is where the actual business logic lives.
// It's separate from the global entry point class for better organization and testing.
public with sharing class GeocodingLogic {
    // Since we defined the inputs and outputs as inner classes, we use dot notation to reference them.
    public List<GeocodingAction.GeocodingResponse> performGeocoding(List<GeocodingAction.GeocodingRequest> requests) {
        List<GeocodingAction.GeocodingResponse> results = new List<GeocodingAction.GeocodingResponse>();

        // This method would contain your complex, bulkified business logic.
        // For example, you can aggregate all requests into a single callout
        // to an external geocoding service.

        // For this simplified example, we loop and return mock results.
        for (GeocodingAction.GeocodingRequest req : requests) {
            // In a real implementation, you would perform a callout and handle errors.
            if (req.postalCode == '94105') {
                results.add(GeocodingAction.success(37.7749, -122.4194));
            } else {
                results.add(GeocodingAction.error('Address could not be found.'));
            }
        }
        return results;
    }
}
```

**See Also**

- [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-global-best-practices.md)
- [Access Modifiers](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-access-modifiers.md)
- [InvocableMethod Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablemethod.md)
- [InvocableVariable Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablevariable.md)
- [Use the with sharing, without sharing, and inherited sharing Keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-sharing.md)
- [Set an Access Mode for Database Operations](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-enforce-usermode.md)
- [_Salesforce Developers Blog_: Build Custom Agent Actions Using Apex](https://developer.salesforce.com/blogs/2024/03/build-custom-copilot-actions-using-apex)
