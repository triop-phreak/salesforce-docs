---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56f4768e1f3073bc161daee83e6d4cf2cafebe2b1c5600e956718f38257ec69e
title: Interview Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-flow/interview/flow-interview-class.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/flow-interview-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b2bbfa2bbbbda9fe655bd23aed8cce63ad2f20dcd78b60fb3493e1be5779f6
products:
  - Salesforce Platform
---

# Interview Class

The `Flow.Interview` class provides advanced controller access to flows and the ability to start a flow.

## Namespace

[Flow](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-flow.md)

## Usage

SOQL and DML limits apply during flow execution. See [Per-Transaction Flow Limits](https://help.salesforce.com/articleView?id=flow_considerations_limit_transaction.htm) in Salesforce Help.

To create an Interview object, you have two options.

**note:** We recommend only using `createInterview()` if you must reuse your method or class. Using `createInterview()` has these drawbacks.

-   If you package a class that uses `createInterview()`, you have to add the associated flow manually.
-   If you delete a flow, Salesforce doesn't check if it's referenced with `createInterview()`.

-   Create the object directly in your class by using either of these, where *flowName* and *namespace* are placeholder values:

    -   No namespace: `Flow.Interview.flowName`
    -   Namespace: `Flow.Interview.namespace.flowName`
-   Create the object dynamically by using `createInterview()`

To enforce sharing rules, run the flow or Apex on API version 62.0 or later. The Apex class must be declared using the `with sharing` keyword. The flow runs more securely in the default context when an Apex class that’s declared using the `with sharing` keyword launches an autolaunched flow. The flow enforces the sharing rules of the user that executes the Apex class. Data access is restricted to the sharing rules of the user that executed the Apex class. For example, a query can return fewer rows than it did in system context without sharing. An operation can fail because the user doesn’t have the correct permissions.

## Examples: Starting Flow Interviews

These examples are all sample controllers that start an interview for the flow from the [Build a Discount Calculator](https://trailhead.salesforce.com/projects/flow_calculate) project on Trailhead. Each shows a different permutation, based on:

-   Whether the interview is created statically, with `Flow.Interview.myFlow`, or dynamically, with `createInterview()`, where *myFlow* is a placeholder value.
-   Whether the flow is managed or local.

Interview Created Statically for a Local Flow


```apex
{
  Map<String, Object> inputs = new Map<String, Object>();
  inputs.put('AccountID', myAccount);
  inputs.put('OpportunityID', myOppty);
  
  Flow.Interview.Calculate_discounts myFlow = 
    new Flow.Interview.Calculate_discounts(inputs);
  myFlow.start();
}
```

Interview Created Dynamically for a Local Flow


```apex
public void callFlow(String flowName, Map <String, Object> inputs) {
  Flow.Interview myFlow = Flow.Interview.createInterview(flowName, inputs);
  myFlow.start();
}
```

Interview Created Statically for a Managed Flow


```apex
{
  Map<String, Object> inputs = new Map<String, Object>();
  inputs.put('AccountID', myAccount);
  inputs.put('OpportunityID', myOppty);
  
  Flow.Interview.myNamespace.Calculate_discounts myFlow = 
    new Flow.Interview.myNamespace.Calculate_discounts(inputs);
  myFlow.start();
}
```

Interview Created Dynamically for a Managed Flow


```apex
public void callFlow(String namespace, String flowName, Map <String, Object> inputs) {
  Flow.Interview myFlow = Flow.Interview.createInterview(namespace, flowName, inputs);
  myFlow.start();
}
```

## Example: Getting Variable Values

This sample uses the `getVariableValue` method to obtain breadcrumb (navigation) information from a flow. If that flow contains subflow elements, and each of the referenced flows also contains a _vaBreadCrumb_ variable, you can provide users with breadcrumbs regardless of which flow the interview is running.


```apex
public with sharing class SampleController {

   //Instance of the flow
   public Flow.Interview.Flow_Template_Gallery myFlow {get; set;}

   public String getBreadCrumb() {
      String aBreadCrumb;
      if (myFlow==null) { return 'Home';}
      else aBreadCrumb = (String) myFlow.getVariableValue('vaBreadCrumb');

      return(aBreadCrumb==null ? 'Home': aBreadCrumb);

   }
}

```

**See Also**  


-   [*Tooling API Objects*: FlowTestCoverage](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_flowtestcoverage.htm)

-   [*Apex Developer Guide*: Add a Test Class](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-test.html)
-   [*Salesforce Help*: Launch a Flow from Apex](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm)

-   [*Apex Developer Guide*: Launch a Flow from Apex](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm)

## Interview Methods

The following are instance methods for `Interview`.

### `createInterview(namespace, flowName, inputVariables)`

Creates an interview for a namespaced flow.

#### Signature

`public static Flow.Interview createInterview(String namespace, String flowName, Map<String,ANY> inputVariables)`



#### Parameters

-   **_namespace_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The flow’s namespace.

-   **_flowName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The flow’s API name.

-   **_inputVariables_**:

    Type: Map\<String,Object\>

    Initial values for the flow’s input variables.


#### Return Value

Type: Flow.Interview

#### Usage

Use this method to dynamically create a Flow.Interview object for the `start()` method.

How you get output variable values from an interview depends on the type of the Apex variable where you're storing the interview.

-   If the variable is cast to a specific flow, you can use *myFlow.myVar* to access a variable, where *myVar* is the name of the variable.

    
    ```apex
    system.debug('My Output Variable: ' + myFlow.varName);
    ```

-   If the variable is of type Flow.Interview but not cast to a specific flow, you must use getVariableValue() to access the flow's variables.

    
    ```apex
    system.debug('My Output Variable: ' + myFlow.getVariableValue('varName'));
    ```


If the flow doesn't exist in the current org, a TypeException is thrown.

### `createInterview(flowName, inputVariables)`

Creates an interview for a flow.

#### Signature

`public static Flow.Interview createInterview(String flowName, Map<String,Object> inputVariables)`



#### Parameters

-   **_flowName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The flow’s API name.

-   **_inputVariables_**:

    Type: Map\<String,Object\>

    Initial values for the flow’s input variables.


#### Return Value

Type: Flow.Interview

#### Usage

Use this method to dynamically create a Flow.Interview object for the `start()` method.

How you get output variable values from an interview depends on the type of the Apex variable where you're storing the interview.

-   If the variable is cast to a specific flow, you can use *myFlow.myVar* to access a variable, where *myVar* is the name of the variable.

    
    ```apex
    system.debug('My Output Variable: ' + myFlow.varName);
    ```

-   If the variable is of type Flow.Interview but not cast to a specific flow, you must use getVariableValue() to access the flow's variables.

    
    ```apex
    system.debug('My Output Variable: ' + myFlow.getVariableValue('varName'));
    ```


If the flow doesn't exist in the current org, a TypeException is thrown.

### `getVariableValue(variableName)`

Returns the value of the specified flow variable. The flow variable can be in the flow embedded in the Visualforce page, or in a separate flow that is called by a subflow element.

#### Signature

`public Object getVariableValue(String variableName)`



#### Parameters

-   **_variableName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Specifies the unique name of the flow variable.


#### Return Value

Type: Object

#### Usage

The returned variable value comes from whichever flow the interview is running. If the specified variable can't be found in that flow, the method returns `null`.

This method checks for the existence of the variable at run time only, not at compile time.

### `start()`

Starts an instance (interview) for an autolaunched or user provisioning flow.

#### Signature

`public Void start()`



#### Return Value

Type: Void

#### Usage

This method can be used only with flows that have one of these types.

-   Autolaunched Flow
-   User Provisioning Flow

For details, see “[Flow Types](https://help.salesforce.com/articleView?id=flow_concepts_type.htm)” in Salesforce Help.

When a flow user invokes an autolaunched flow, the active flow version runs. If there’s no active version, the latest version runs. When a flow admin invokes a flow, the latest version always runs.

