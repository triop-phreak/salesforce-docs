---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da993d391e8ac1a4673ca215648719eb2cde4c2926c18d77178bb8bf203f51c6
title: Start a Flow from Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_system_apex_invoke_a_flow_from_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_apex_invoke_a_flow_from_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18270f5fd2e66da579cf22dbede453f76ab8e3ade9e84b936ab90baa5317fefb
description: Flows started from Apex can include complex business logic and enhanced error handling, and can integrate with external systems more effectively. This approach promotes reusability by encapsulating logic within flows that can be called as needed. It also provides greater control over execution context and order of operations. The combination of Apex and flow helps you create more powerful and flexible apps that are easier to maintain.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Start a Flow from Apex

Flows started from Apex can include complex business logic and enhanced error handling, and can integrate with external systems more effectively. This approach promotes reusability by encapsulating logic within flows that can be called as needed. It also provides greater control over execution context and order of operations. The combination of Apex and flow helps you create more powerful and flexible apps that are easier to maintain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Starting a flow from Apex as a flow admin uses the latest version of the flow, regardless of activation status.

You can use the `Invocable.Action` class or the `Flow.Interview` class to start a flow from Apex. Consider the differences between the two classes.

- If you use the `Invocable.Action` class to run flows, the flows run in batches with bulkification, but you can only reference flows dynamically. You provide a string value for the flow name that doesn't provide referential integrity. This approach can be better when you want to run arbitrary flows, but not when you're calling a specific flow.
- To get referential integrity, use the `Flow.Interview` class to reference flows statically. You can’t package or deploy the Apex without the flow existing in either the target org, the deployment, or the package. However, the `Flow.Interview` class can't run in batches by using bulkification.

Salesforce Object Query Language (SOQL) and Data Manipulation Language (DML) limits apply during flow execution. See [Per-Transaction Flow Limits](https://help.salesforce.com/articleView?id=flow_considerations_limit_transaction.htm&language=en_US) in Salesforce Help.

In the examples, consider this sample flow:

- Flow API name: MyFunFlow
- The flow has two text variables that are available for input:
    - inputA
    - inputB
- The flow has one text variable that’s available for output:
    - outputVariable
- The flow has an Assignment element that concatenates the values of inputA and inputB with a space in between, and assigns the result to outputVariable

## Running a Single Autolaunched Flow from Apex with the Invocable.Action Class

To run a flow by using `Invocable.Action`, create an instance of the `Invocable.Action` class by using the `createCustomAction()` method. Set the input variable values for one or more instances of the flow you want to run, and then run the `invoke()` method. The `invoke()` method returns an object that can read any errors or outputs the flow provides.

```java
/* Set the input variable values into a Map<String,Object> with each input as a key, and the input value you want to set as the value */
Map<String,Object> flowInputVariables = new Map<String,Object>();
flowInputVariables.put('inputA','hello');
flowInputVariables.put('inputB','world');

/* Put the input map(s) into a List. Each item in this list represents a flow interview that's invoked together in a single batch run that uses flow bulkification. You must use a list, even if you want to run just one instance of the flow. */
List<Map<String,Object>> flowInputs = new List<Map<String,Object>>{ flowInputVariables };

/* Initialize the flow as an action with the Action Type 'flow' and the API name of the flow */
Invocable.Action flowAction = Invocable.Action.createCustomAction('flow','MyFunFlow');

/* Use the input parameters to prepare the invocations that will be invoked */
flowAction.setInvocations(flowInputs);

/* Invoke the flow, assigning the results to a list of Invocable.Action.Result */
List<Invocable.Action.Result> flowResults = flowAction.invoke();

/* Read the results and outputs of the invocation */
for (Invocable.Action.Result result : flowResults) {
	if (result.isSuccess() == false) {
		// This invocation failed! Read what the errors are with getErrors()
		List<Invocable.Action.Error> errors = result.getErrors();
	} else {
		// Success! Read the outputs with getOutputParameters()
		Map<String,Object> outputValues = result.getOutputParameters();
		String myFlowOutput = (String)outputValues.get('outputVariable');
		System.debug('Result: ' + myFlowOutput);
	}
}
```

The debug logs show:

```
> Result: hello world
```

## Running Multiple Instances of an Autolaunched Flow with the Invocable.Action Class and a Single invoke()

With `Invocable.Action`, you can run multiple instances of the same flow for different sets of inputs.

```java
/* Set the input variable values into a Map<String,Object> with each input as a key, and the input value you want to set as the value. */
Map<String,Object> flowInput1 = new Map<String,Object>();
flowInput1.put('inputA','hello');
flowInput1.put('inputB','world');

Map<String,Object> flowInput2 = new Map<String,Object>();
flowInput2.put('inputA','foo');
flowInput2.put('inputB','bar');

/* Put the input map(s) into a list. Each item in this list represents a flow interview invoked together in a single batch run that uses flow bulkification. You must use a list, even if you want to run one instance of the flow only. */
List<Map<String,Object>> flowInputs = new List<Map<String,Object>>();
flowInputs.add(flowInput1);
flowInputs.add(flowInput2);

/* Initialize the flow as an action with the Action Type 'flow' and the API name of the flow */
Invocable.Action flowAction = Invocable.Action.createCustomAction('flow','MyFunFlow');

/* Use the input parameters to prepare the invocations that will be invoked */
flowAction.setInvocations(flowInputs);

/* Invoke the flow, setting the result to a list of Invocable.Action.Result */
List<Invocable.Action.Result> flowResults = flowAction.invoke();

/* Read the results and outputs of the invocation */
for (Invocable.Action.Result result : flowResults) {
	if (result.isSuccess() == false) {
		// This invocation failed! Read what the errors are with getErrors()
		List<Invocable.Action.Error> errors = result.getErrors();
	} else {
		// Success! Read the outputs with getOutputParameters()
		Map<String,Object> outputValues = result.getOutputParameters();
		String myFlowOutput = (String)outputValues.get('outputVariable');
		System.debug('Result: ' + myFlowOutput);
	}
}
```

The debug logs show:

```
> Result: hello world
> Result: foo bar
```

## Running a Single Autolaunched Flow from Apex with the Flow.Interview Class

To run a flow by using the `Flow.Interview` class, create an instance of the `Flow.Interview` by using the `createInterview()` method, or a static instance of `Flow.Interview.FlowApiName`. Set the input variables, and then run the `start()` method. After running the `start()` method, you can read the resulting values of any output variables by using the `getVariableValue()` method on the instance of the `Flow.Interview`.

You can only run one `Flow.Interview` at a time with either the dynamic or static approaches.

## Dynamically Run the Flow with Flow.Interview.createInterview()

```java
/* Set the input variable values into a Map<String,Object> with each input as a key, and the input value you want to set as the value */
Map<String,Object> flowInputVariables = new Map<String,Object>();
flowInputVariables.put('inputA','hello');
flowInputVariables.put('inputB','world');

/* Initialize the flow using the API name of the flow and the list of inputs you've defined */
Flow.Interview myFlow = Flow.Interview.createInterview('MyFunFlow',flowInputVariables);

/* Run the flow */
myFlow.start();

/* Read the results and outputs of the invocation */
String myFlowOutput = (String)myFlow.getVariableValue('outputVariable');

System.debug('Result: ' + myFlowOutput);
```

```
> Result: hello world
```

## Statically Run the Flow with Flow.Interview.FlowApiName

```java
/* Set the input variable values into a Map<String,Object> with each input as a key, and the input value you want to set as the value */
Map<String,Object> flowInputVariables = new Map<String,Object>();
flowInputVariables.put('inputA','hello');
flowInputVariables.put('inputB','world');

/* Initialize the flow using the API name of the flow and the list of inputs you've defined. By using this mechanism, you are creating a static reference to the flow, meaning any deployment or packaging of this Apex requires the flow to exist in the target org, deployment, or package */
Flow.Interview myFlow = new Flow.Interview.MyFunFlow(flowInputVariables);

/* Run the flow */
myFlow.start();

/* Read the results and outputs of the invocation */
String myFlowOutput = (String)myFlow.getVariableValue('outputVariable');

System.debug('Result: ' + myFlowOutput);
```

```
> Result: hello world
```

## Running Screen Flows in Custom Code

From Visualforce: see [Embed a Flow in a Visualforce Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_vf.htm&type=5&language=en_US)

From a custom Lightning component: see [Embed a Flow in a Custom Aura Component](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lc.htm&type=5&language=en_US)

#### See Also

- [_Apex Reference Guide_: Interview Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/flow_interview_class.htm)
- [_Apex Reference Guide_: Action Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action.htm)