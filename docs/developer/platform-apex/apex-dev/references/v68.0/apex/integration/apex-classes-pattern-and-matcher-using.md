---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 909e16ec437e3228afb9ed818d3651065bcdccd9c13e2d3ab9fd590695e48837
title: Using Patterns and Matchers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-classes-pattern-and-matcher-using.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-using.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce567286c30049b618a06c2e94ef51a14768d1548fc0023bba67642df0a72008
products:
  - Salesforce Platform
---

# Using Patterns and Matchers

Apex provides patterns and matchers that enable you to search text using regular expressions.

A pattern is a compiled representation of a regular expression. Patterns are used by matchers to perform match operations on a character string.

A _regular expression_ is a string that is used to match another string, using a specific syntax. Apex supports the use of regular expressions through its _Pattern_ and _Matcher_ classes.

**note:** In Apex, Patterns and Matchers, as well as regular expressions, are based on their counterparts in Java. See [`http://java.sun.com/j2se/1.5.0/docs/api/index.html?java/util/regex/Pattern.html`](http://java.sun.com/j2se/1.5.0/docs/api/index.html?java/util/regex/Pattern.html).

Many Matcher objects can share the same Pattern object, as shown in the following illustration:

![A flow chart showing flow from Regular Expression to Matcher object](https://developer.salesforce.com/media/apex-dev/PatternAndMatcher.gif)

Many Matcher objects can be created from the same Pattern object.

Regular expressions in Apex follow the standard syntax for regular expressions used in Java. Any Java-based regular expression strings can be easily imported into your Apex code.

**note:** Salesforce limits the number of times an input sequence for a regular expression can be accessed to 1,000,000 times. If you reach that limit, you receive a runtime error.

All regular expressions are specified as strings. Most regular expressions are first compiled into a Pattern object: only the String `split` method takes a regular expression that isn't compiled.

Generally, after you compile a regular expression into a Pattern object, you only use the Pattern object once to create a Matcher object. All further actions are then performed using the Matcher object. For example:



```apex
// First, instantiate a new Pattern object "MyPattern"
Pattern MyPattern = Pattern.compile('a*b');

// Then instantiate a new Matcher object "MyMatcher"
Matcher MyMatcher = MyPattern.matcher('aaaaab');

// You can use the system static method assert to verify the match
Assert.isTrue(MyMatcher.matches());
```

If you are only going to use a regular expression once, use the `Pattern` class `matches` method to compile the expression and match a string against it in a single invocation. For example, the following is equivalent to the code above:



```apex
Boolean Test = Pattern.matches('a*b', 'aaaaab');
```

- **[Using Regions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-regions.md)**


    A Matcher object finds matches in a subset of its input string called a _region_. The default region for a Matcher object is always the entirety of the input string. However, you can change the start and end points of a region by using the `region` method, and you can query the region's end points by using the `regionStart` and `regionEnd` methods.

- **[Using Match Operations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-matching.md)**

- **[Using Bounds](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-bounds.md)**

- **[Understanding Capturing Groups](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-capturing-groups.md)**

- **[Pattern and Matcher Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-example.md)**
