---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 914311fac3aa9a762c085a9c22336852cde3e2ac2a0cb707498d410758b41458
title: Using XPath with the XML Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/xml-module/latest/xml-xpath.md
canonical_url: https://docs.mulesoft.com/xml-module/latest/xml-xpath
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f692a4a73b3ba99dde334c3e3c5404536143ddc3387a5b15075c784cbf296ee7
description: MuleSoft Documentation Site
products:
  - XML Module
release: "1.4"
latest: true
---
---
product: XML Module
version: 1.4
is-latest-version: true
---

# Using XPath with the XML Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The `<xml-module:xpath-extract>` operation supports the evaluation of XPath expressions.

Because XPath expressions can match any number of individual elements, this operation returns a list
of Strings. If no element matches the expression, the operation returns an empty list.

XPath expressions are also namespace-aware, so this operation allows namespace mappings. These
mappings are merged with any `namespaces` defined in the referenced `namespace-directory`, meaning
that the evaluation combines both sets of namespace mappings.

Although MuleSoft supports the XPath standard, DataWeave is capable of achieving the same use cases
and is the recommended tool for extracting and transforming XML documents.

This example shows how to work with XML that contains the script of the play Othello by William
Shakespeare. The XML file looks like this:

```xml
<?xml version="1.0"?>
<!--<!DOCTYPE PLAY SYSTEM "play.dtd">-->
<PLAY>
    <TITLE>The Tragedy of Othello, the Moor of Venice</TITLE>
    <FM>
        <P>Text placed in the public domain by Moby Lexical Tools, 1992.</P>
        <P>SGML markup by Jon Bosak, 1992-1994.</P>
        <P>XML version by Jon Bosak, 1996-1998.</P>
        <P>This work may be freely copied and distributed worldwide.</P>
    </FM>
    <PERSONAE>
        <TITLE>Dramatis Personae</TITLE>

        <PERSONA>DUKE OF VENICE</PERSONA>
        <PERSONA>BRABANTIO, a senator.</PERSONA>
        <PERSONA>Other Senators.</PERSONA>
        <PERSONA>GRATIANO, brother to Brabantio.</PERSONA>
        <PERSONA>LODOVICO, kinsman to Brabantio.</PERSONA>
        <PERSONA>OTHELLO, a noble Moor in the service of the Venetian state.</PERSONA>
        <PERSONA>CASSIO, his lieutenant.</PERSONA>
        <PERSONA>IAGO, his ancient.</PERSONA>
        <PERSONA>RODERIGO, a Venetian gentleman.</PERSONA>
        <PERSONA>MONTANO, Othello's predecessor in the government of Cyprus.</PERSONA>
        <PERSONA>Clown, servant to Othello. </PERSONA>
        <PERSONA>DESDEMONA, daughter to Brabantio and wife to Othello.</PERSONA>
        <PERSONA>EMILIA, wife to Iago.</PERSONA>
        <PERSONA>BIANCA, mistress to Cassio.</PERSONA>
        <PERSONA>Sailor, Messenger, Herald, Officers, Gentlemen, Musicians, and Attendants.</PERSONA>
    </PERSONAE>

    <SCNDESCR>SCENE  Venice: a Sea-port in Cyprus.</SCNDESCR>
    <PLAYSUBT>OTHELLO</PLAYSUBT>
    <ACT><TITLE>ACT I</TITLE>
    <SCENE><TITLE>SCENE I.  Venice. A street.</TITLE>
    <STAGEDIR>Enter RODERIGO and IAGO</STAGEDIR>
    <SPEECH>
        <SPEAKER>RODERIGO</SPEAKER>
        <LINE>Tush! never tell me; I take it much unkindly</LINE>
        <LINE>That thou, Iago, who hast had my purse</LINE>
        <LINE>As if the strings were thine, shouldst know of this.</LINE>
    </SPEECH>

.....
<!-- A LOT MORE CONTENT -->
```

Assumethat you have the text of the entire play in the format shown above. You can use this script
to extract all lines that contain the word `handkerchief`:

XPath Script

```xml
<xml-module:xpath-extract xpath="//LINE[contains(., $word)]"> (1)
    <xml-module:context-properties>#[{'word': 'handkerchief'}]</xml-module:context-properties> (2)
</xml-module:xpath-extract>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Provides an XPath expression that uses the <code>$</code> prefix to reference context properties.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Uses DataWeave in the <code>context-properties</code> parameter to produce the context properties.</td></tr></tbody></table>

The XPath script above outputs the following List of Strings, where each `LINE` is a different item
in the list:

Output

```xml
<LINE>For the same handkerchief?</LINE>
<LINE>What handkerchief?</LINE>
<LINE>What handkerchief?</LINE>
<LINE>Have you not sometimes seen a handkerchief</LINE>
<LINE>I know not that; but such a handkerchief--</LINE>
<LINE>Where should I lose that handkerchief, Emilia?</LINE>
<LINE>Lend me thy handkerchief.</LINE>
<LINE>That handkerchief</LINE>
<LINE>Fetch me the handkerchief: my mind misgives.</LINE>
<LINE>The handkerchief!</LINE>
<LINE>The handkerchief!</LINE>
<LINE>The handkerchief!</LINE>
<LINE>Sure, there's some wonder in this handkerchief:</LINE>
<LINE>But if I give my wife a handkerchief,--</LINE>
<LINE>But, for the handkerchief,--</LINE>
<LINE>Boding to all--he had my handkerchief.</LINE>
<LINE>--Handkerchief--confessions--handkerchief!--To</LINE>
<LINE>--Is't possible?--Confess--handkerchief!--O devil!--</LINE>
<LINE>mean by that same handkerchief you gave me even now?</LINE>
<LINE>By heaven, that should be my handkerchief!</LINE>
<LINE>And did you see the handkerchief?</LINE>
<LINE>That handkerchief which I so loved and gave thee</LINE>
<LINE>By heaven, I saw my handkerchief in's hand.</LINE>
<LINE>I saw the handkerchief.</LINE>
<LINE>It was a handkerchief, an antique token</LINE>
<LINE>O thou dull Moor! that handkerchief thou speak'st of</LINE>
<LINE>How came you, Cassio, by that handkerchief</LINE>
```

By default, the operation attempts to transform an XML document at the message payload level.
However, you can use the `content` parameter to supply the input document:

```xml
<flow name="linesFromOthello">
    <file:read path="othello.xml" target="othello" />
    <xml-module:xpath-extract xpath="//LINE[contains(., $word)]">
        <xml-module:content>#[vars.othello]</xml-module:content>
        <xml-module:context-properties>#[{'word': 'handkerchief'}]</xml-module:context-properties>
    </xml-module:xpath-extract>
</flow>
```

The example above gets the content from elsewhere (in this case, from a file in the filesystem) and
then references it using a simple expression.

## Mapping Namespaces

There are cases in which the input XML document contains elements with different namespaces, for
example:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body foo="bar">
    <ns1:echo xmlns:mule="http://simple.component.mule.org/">
      <ns1:echo>Hello!</ns1:echo>
    </ns1:echo>
  </soap:Body>
</soap:Envelope>
```

The following example maps each `prefix` used in the XPath expressions to the corresponding
namespace `uri`.

```xml
 <flow name="xpathWithInlineNs">
    <xml-module:xpath-extract xpath="/soap:Envelope/soap:Body/mule:echo/mule:echo">
        <xml-module:namespaces>
            <xml-module:namespace prefix="soap" uri="http://schemas.xmlsoap.org/soap/envelope/"/>
            <xml-module:namespace prefix="mule" uri="http://simple.component.mule.org/"/>
        </xml-module:namespaces>
    </xml-module:xpath-extract>
</flow>
```

But what happens if you need to execute several XPath expressions that use the same namespaces? To
avoid performing the mapping each time, you can create a `namespace-directory` for the mappings and
then reference that directory, for example:

```xml
<xml-module:namespace-directory name="fullNs"> (1)
    <xml-module:namespaces>
        <xml-module:namespace prefix="soap" uri="http://schemas.xmlsoap.org/soap/envelope/"/>
        <xml-module:namespace prefix="mule" uri="http://simple.component.mule.org/"/>
    </xml-module:namespaces>
</xml-module:namespace-directory>

<flow name="xpathWithFullNs">
    <xml-module:xpath-extract
      xpath="/soap:Envelope/soap:Body/mule:echo/mule:echo"
      namespaceDirectory="fullNs"/> (2)(3)
</flow>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The <code>namespace-directory</code> element is used to map prefixes to the actual namespace URIs. Notice these prefixes should match those used in the input document.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>You can then reference those prefixes in your XPath expression.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Finally, use the <code>namespaceDirectory</code> parameter to reference the mapping created in step 1.</td></tr></tbody></table>

Finally, you can combine use cases. For example, you can have a global `namespaceDirectory` that
contains some mappings and then add additional ones at the operation level. This combination is
useful if you have a lot of documents that all contain the `soap` namespace but only one of them
contains the `mule` namespace:

```xml
<xml-module:namespace-directory name="partialNs"> (1)
    <xml-module:namespaces>
        <xml-module:namespace prefix="soap" uri="http://schemas.xmlsoap.org/soap/envelope/"/>
    </xml-module:namespaces>
</xml-module:namespace-directory>

<flow name="xpathWithMergedNs">
    <xml-module:xpath-extract
      xpath="/soap:Envelope/soap:Body/mule:echo/mule:echo"
      namespaceDirectory="partialNs"> (2) (3)
        <xml-module:namespaces>
            <xml-module:namespace prefix="mule" uri="http://simple.component.mule.org/"/> (4)
        </xml-module:namespaces>
    </xml-module:xpath-extract>
</flow>
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>As you did previously, declare a <code>namespace-directory</code>, but supply only the common namespaces.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Provide your XPath expression.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Reference the partial namespace directory.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Provide the additional mapping.</td></tr></tbody></table>

It is important to note that the prefixes used in the mappings and XPath expressions must match the
ones used in the input document.

## Using XPath as a Function

The XML module provides a DataWeave function for extracting values using XPath. This is useful in
cases such as a `<choice>` or `<foreach>` routers.

Note that you can also use this function inside any DataWeave transformation.

## Using the XPath Function with <foreach>

In the following example, `<foreach>` is used to iterate over all the lines in the previous
[Othello lines](#othello_lines) example, and process them separately:

```xml
<foreach collection="#[XmlModule::xpath('//LINE', payload, {})]">
    <flow-ref name="processLine" />
</foreach>
```

- The first argument is the XPath expression.

- The second argument is the input document, which, in this case, is the message payload.

- The third argument is the context properties, which, in this case, are not required, so the
  function passes an empty object (`{}`).

- The fourth argument is **optional** and provides the namespaces to evaluate the expression xpath.

## Using XPath Function with <choice>

Returning to the [Othello lines](#othello_lines) example, suppose you want to do something if the
input document does not contain the word `handkerchief`.

```xml
<choice>
    <when expression="#[isEmpty(XmlModule::xpath('//LINE[contains(., \$word)]', vars.untrustedOthello, {'word': 'handkerchief'}))]">
        <flow-ref name="alteredOthello" />
    </when>
</choice>
```

- Since the `XmlModule::xpath` function returns a list, the previous example uses the DataWeave
  `isEmpty()` function to test whether or not the output is empty.

- The first argument of the XPath function is an expression that uses the `$word` context property.

- The second argument is the input document within a variable.

- The third argument provides the context properties values.

- The fourth argument is **optional** and provides the namespaces to evaluate the expression xpath.

## Using XPath Function with Namespaces

When the input document has XML namespaces, the XPath function needs that information to perform the
evaluation. In the following examples, you use the `set-payload` component to get the book’s title,
author’s name and book’s year tag from an input document. The document has an explicit default
`xmlns` attribute and other `xmlns` attributes for languages and author:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Book xmlns="http://www.books.org/2001/XMLSchema"
      xmlns:lang="http://www.books.org/2001/XMLLang"
      xmlns:author="http://www.books.org/2001/XMLAuthors">
    <Title>Fundamentals</Title>
    <Year>2001</Year>
    <author:name>David Mills</author:name>
    <lang:name>English</lang:name>
</Book>
```

In the first example, in order to get the book’s title, configure the `set-payload` component as
follows:

```xml
<set-payload value="#[XmlModule::xpath('/b:Book/b:Title/text()', payload, {}, [{prefix:'b', uri:'http://www.books.org/2001/XMLSchema'}])]" />
```

The result output is `Fundamentals`.

In the second example, to get the author’s name, configure the `set-payload` component as follows:

```xml
<set-payload value="#[XmlModule::xpath('/b:Book/author:name/text()', payload, {}, [{prefix:'b', uri:'http://www.books.org/2001/XMLSchema'}, {prefix:'author', uri:'http://www.books.org/2001/XMLAuthors'}])]" />
```

The result output is `David Mills`.

In the third example, to get the book’s year tag, configure the `set-payload` component as follows:

```xml
<set-payload value="#[XmlModule::xpath('/b:Book/b:Year', payload, {}, [{prefix:'b', uri:'http://www.books.org/2001/XMLSchema'}])]" />
```

The result output that contains the `xmlns` attribute is
`<Year xmlns="http://www.books.org/2001/XMLSchema">2001</Year>`.

## See Also

[XML Module Overview](https://docs.mulesoft.com/xml-module/latest/)
