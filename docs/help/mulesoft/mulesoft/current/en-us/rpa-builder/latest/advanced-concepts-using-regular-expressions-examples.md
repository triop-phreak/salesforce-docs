---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2f875359a04c2b6cbc2f0c7aab5af10baad5aefcd10e916f9ec526d5d0239810
title: Regex Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/advanced-concepts-using-regular-expressions-examples.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/advanced-concepts-using-regular-expressions-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9e1bb2d2fb915246f42bfb67d57b13b3c180b9a9278854643fff00415b1dc79
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Regex Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following are some examples of using Regular Expressions.

## Example 1: Identifying an Exact Window Title

Action steps identify window titles without using regular expressions if the given string can be
found in its entirety in an existing window title. It does not matter if there are any preceding or
following characters.

Sometimes an application opens two different windows where the title of one is contained in the
other. A typical example is _SAP_, where you log on to a system with the _SAP Logon_ application. In
this case you will have these two windows on your desktop:

![Example SAP - two windows](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-examples-image1.png)

The usual way of identifying a window by searching for a part of its title will not work, since a
search for the text "SAP" in the window title would return two valid results.

In this case, best practice is to enable the _Use Regex_ function and only allow exact matches for
window titles. You can do this using the following pattern _^\[exact\_window\_name\]$_

For this specific example the regular expression would look like this:

![Example for regular expression](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-examples-image2.png)

The _^_ indicates that the expression starts here, there must be no preceding characters. The
_$_ indicates that the end of the expression is the last character before the _$_.

## Example 2: Identifying Window Titles with Dynamic Beginning, Middle, and End Components

Some applications first state their own name in the window title, followed by a dynamic component,
such as a session or user ID, and then a module name or similar at the end. Sometimes a _Workflow_
opens more than one application and uses more than one module within an application. If it is
necessary to check for the correct use of a module in an application, you might need to identify a
window title that is not consistently the same, but rather is separated by dynamic parts.

One such application is _Microsoft Dynamics AX_.

![Example for Microsoft Dynamics AX](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-examples-image3.png)

If you need to identify a "Dynamics AX" window that contains the text "cfu" near the end of the
title, you can use the following regular expression:

![Example for regular expression](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-examples-image4.png)

Using _.\*_ allows there to be any number of alphanumeric characters before the term "Dynamics AX",
thereby accounting for the word "Microsoft". Using the same method, the example allows there to be a
string of any length between "Dynamics AX" and "cfu".

How does this work? The _._ stands for exactly one alphanumeric character, excluding newline. The
_\*_ is a quantifier that tells the software processing the regular expression that the previous
character may repeat indefinitely.

Thus the single _._ at the end before the closing _$_ indicates that there has to be exactly one
alphanumeric character (excluding newline) present.

## Example 3: Making a Window Title Search Case Insensitive/Use of Environment Variables

Some window titles might include components such as the name of the logged-in user. It is a good
idea to use the environment variable _%Username%_ to identify the window at runtime so the
_Workflow_ does not have to be changed if the user changes (or if the user is random in the first
place).

It might happen that the username in the application uses upper case, but the environment variable
returns lower case, for example "User" and "user".

If you want to identify the window title by using the environment variable you have to make sure the
case does not matter. You achieve this by using _(?i)_ at the start of your regular expression.

![Example for regular expression](/mulesoft/current/en-us/rpa-builder/latest/_images/advanced-concepts-using-regular-expressions-examples-image5.png)

This regular expression would find a window title like "Document user.txt – Editor".

## See Also

- [Testing Regular Expressions](https://docs.mulesoft.com/rpa-builder/latest/advanced-concepts-using-regular-expressions-testing-regular-expression)
