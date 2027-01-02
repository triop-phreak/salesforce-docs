---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be32f122cd7faaf26825794b9a087bc36677128e456bb543fcc0f4144567c6fc
title: Notifications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/notifications.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/notifications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4040382fbc09d91bd7679ed96748bccd17ea0bc77400d9ea848727f1f0221cc0
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
keywords: notification, sdk, operations, sources
---

# Notifications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**Available since version 1.1**

Notifications in Mule are a way of communicating actions to other components. They are mostly used
for monitoring.

## Defining Notifications

The first step is to define all the notifications that can be fired by a Module. You do this by
defining an `Enum` that implements the `NotificationActionDefinition` interface. Each value defined
in the `Enum` is considered to be notification action.

Since you can include data within a notification, you must provide each associated `DataType`.

In the example below, `NEW_EVENT` and `FINISHED_EVENT` actions are declared. They have an `Integer`
and a custom object (`SimpleObject`) as data.

```java
public enum SimpleNotificationAction implements NotificationActionDefinition<SimpleNotificationAction> {

  NEW_EVENT(DataType.fromType(Integer.class)),

  FINISHED_EVENT(DataType.fromType(SimpleObject.class));

  private final DataType dataType;

  SimpleNotificationAction(DataType dataType) {
    this.dataType = dataType;
  }

  @Override
  public DataType getDataType() {
    return dataType;
  }

}
```

### Registering Notifications in the Module

To identify the notifications that a Module fires, the `@Extension` annotated class should be
annotated with `@NotificationActions`, which references a `NotificationActionDefinition` enum that
contains the defined notifications. Any custom data types you define there will need to be exported,
as well.

```java
@Extension(name = "Foo")
@NotificationActions(SimpleNotificationAction.class)
@Export(classes = {SimpleObject.class})
@Xml(prefix = "test-connector")
public class FooExtension {
  // Content
}
```

## Communicating Which Notifications are Fired

After declaring all the possible notifications in a Module, you need to provide the information that
binds the notifications with the Operations and Sources that fire them.

To do that, you need to implement a `NotificationActionProvider` class that identifies the
notifications that are fired by an Operation or Source.

```java
public class ExecuteNotificationActionProvider implements NotificationActionProvider {
    @Override
    public Set<NotificationActionDefinition> getNotificationActions() {
        HashSet<NotificationActionDefinition> errors = new HashSet<>();
        errors.add(SimpleNotificationAction.NEW_EVENT);
        errors.add(SimpleNotificationAction.FINISHED_EVENT);
        return errors;
    }
}
```

After defining the `NotificationActionProvider`, you can bind it to the proper Operation or Source
using the `@Fires` annotation:

```java
@Fires(ExecuteNotificationActionProvider.class)
public void execute(){
  // operation body
}
```

## Firing Notifications

> [!WARNING] Firing a notification action that is not declared in the `NotificationActionProvider`
> of an Operation or Source will result in a failure. Firing a notification using data that does not
> match the declared type will also result in a failure.

### Operations

To fire a notification from an Operation, you must add a `NotificationEmitter` parameter. You can
then use it to fire notifications with a given `NotificationActionDefinition` and the associated
data, as a `TypedValue`.

```java
@Fires(ExecuteNotificationActionProvider.class)
public void execute(NotificationEmitter notificationEmitter){
  notificationEmitter.fire(NEW_EVENT, TypedValue.of(4));
  // operation body
  notificationEmitter.fire(FINISHED_EVENT, TypedValue.of(new SimpleObject()));
}
```

### Sources

Unlike Operations, Sources not only execute when receiving or generating a new message to be
processed but also when one completes, whether successfully or with a failure.

You can fire notifications from `@OnSuccess`, `@OnError`, and `@OnTerminate` methods by adding a
`NotificationEmitter` parameter, just like you can in Operations.

```java
@OnSuccess
  public void onSuccess(@ParameterGroup(name = "Success Info", showInDsl = true) PersonalInfo successInfo,
                        NotificationEmitter notificationEmitter) {

    // on success body
    notificationEmitter.fire(FINISHED_EVENT, TypedValue.of(successInfo.getSimpleObject()));
  }
```

When receiving or generating a message, however, you can only indicate that you want certain
notifications to be fired once the message is handled by using the `SourceCallbackContext`.

```java
@Override
  public void onStart(SourceCallback<String, Object> sourceCallback) throws MuleException {
    // source body
    context.fireOnHandle(NEW_EVENT, TypedValue.of(7));
    sourceCallback.handle(result, context);
  }
```
