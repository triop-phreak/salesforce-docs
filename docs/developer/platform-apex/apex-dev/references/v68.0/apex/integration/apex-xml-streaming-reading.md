---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 463c6094220bf9466dbd7736aa2b2249bf04f2f9da74e55692552d33100d33ec
title: Reading XML Using Streams
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-xml-streaming-reading.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-streaming-reading.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f496810eedef49f5a03a045c7b34ac89149530146556a87959f2088cd3376d
products:
  - Salesforce Platform
---

# Reading XML Using Streams

The XMLStreamReader class methods enable forward, read-only access to XML data.

Those methods are used in conjunction with HTTP callouts to parse XML data or skip unwanted events. You can parse nested XML content that’s up to 50 nodes deep. The following example shows how to instantiate a new XmlStreamReader object:



```apex
String xmlString = '<books><book>My Book</book><book>Your Book</book></books>';
XmlStreamReader xsr = new XmlStreamReader(xmlString);
```

These methods work on the following XML events:

- An _attribute_ event is specified for a particular element. For example, the element `<book>` has an attribute `title`: `<book title="Salesforce.com for Dummies">`.
- A _start element_ event is the opening tag for an element, for example `<book>`.
- An _end element_ event is the closing tag for an element, for example `</book>`.
- A _start document_ event is the opening tag for a document.
- An _end document_ event is the closing tag for a document.
- An _entity reference_ is an entity reference in the code, for example `!ENTITY title = "My Book Title"`.
- A _characters_ event is a text character.
- A _comment_ event is a comment in the XML file.

Use the `next` and `hasNext` methods to iterate over XML data. Access data in XML using `get` methods such as the `getNamespace` method.

When iterating over the XML data, always check that stream data is available using `hasNext` before calling `next` to avoid attempting to read past the end of the XML data.

## XmlStreamReader Example

The following example processes an XML string.



```apex
public with sharing class XmlStreamReaderDemo {

    // Create a class Book for processing
    public with sharing class Book {
        String name;
        String author;
    }

    public Book[] parseBooks(XmlStreamReader reader) {
        Book[] books = new Book[0];
        boolean isSafeToGetNextXmlElement = true;
        while(isSafeToGetNextXmlElement) {
            // Start at the beginning of the book and make sure that it is a book
            if (reader.getEventType() == XmlTag.START_ELEMENT) {
                if ('Book' == reader.getLocalName()) {
                    // Pass the book to the parseBook method (below)
                    Book book = parseBook(reader);
                    books.add(book);
                }
            }
            // Always use hasNext() before calling next() to confirm
            // that we have not reached the end of the stream
            if (reader.hasNext()) {
                reader.next();
            } else {
                isSafeToGetNextXmlElement = false;
                break;
            }
        }
        return books;
    }

    // Parse through the XML, determine the author and the characters
    Book parseBook(XmlStreamReader reader) {
        Book book = new Book();
        book.author = reader.getAttributeValue(null, 'author');
        boolean isSafeToGetNextXmlElement = true;
        while(isSafeToGetNextXmlElement) {
            if (reader.getEventType() == XmlTag.END_ELEMENT) {
                break;
            } else if (reader.getEventType() == XmlTag.CHARACTERS) {
                book.name = reader.getText();
            }
            // Always use hasNext() before calling next() to confirm
            // that we have not reached the end of the stream
            if (reader.hasNext()) {
                reader.next();
            } else {
                isSafeToGetNextXmlElement = false;
                break;
            }
        }
        return book;
    }
}
```



```apex
@IsTest
private with sharing class XmlStreamReaderDemoTest {
    // Test that the XML string contains specific values
    @IsTest
    static void testBookParser() {

        XmlStreamReaderDemo demo = new XmlStreamReaderDemo();

        String str = '<books><book author="Chatty">Alpha beta</book>' +
            '<book author="Sassy">Baz</book></books>';

        XmlStreamReader reader = new XmlStreamReader(str);
        XmlStreamReaderDemo.Book[] books = demo.parseBooks(reader);

        System.debug(books.size());

        for (XmlStreamReaderDemo.Book book : books) {
            System.debug(book);
        }
    }
}
```

**See Also**

- [_Apex Reference Guide_: XmlStreamReader Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_xml_XmlStream_reader.htm)
