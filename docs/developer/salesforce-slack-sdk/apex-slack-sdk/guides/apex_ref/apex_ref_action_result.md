---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 003af8c08bfed6dcfa89a1fcf1e08f987eb3ed3fae9c47f91fcda7928edc6c0b
title: Work with Action Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/apex_ref/apex_ref_action_result.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/apex_ref_action_result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9cb7c32d0e6923b2414f1c1414de43cce077c8f8e244fbeba48c0bdc794d7b
products:
  - Slack
---
# Work with Action Result

## ActionResult Class

### error(\_exception, errorReport)

**Signature**

```java
public static Slack.ActionResult error(Exception _exception, Slack.ErrorReport errorReport)
```

**Parameters**

_exception_

Type: Exception

_errorReport_

Type: Slack.ErrorReport

**Return Value**

Type: Slack.ActionResult

### error(\_exception)

**Signature**

```java
public static Slack.ActionResult error(Exception _exception)
```

**Parameters**

_exception_

Type: Exception

**Return Value**

Type: Slack.ActionResult

### getException()

**Signature**

```java
public Exception getException()
```

**Return Value**

Type: Exception

### isOk()

**Signature**

```java
public Boolean isOk()
```

**Return Value**

Type: Boolean

### ok()

**Signature**

```java
public static Slack.ActionResult ok()
```

**Return Value**

Type: Slack.ActionResult
