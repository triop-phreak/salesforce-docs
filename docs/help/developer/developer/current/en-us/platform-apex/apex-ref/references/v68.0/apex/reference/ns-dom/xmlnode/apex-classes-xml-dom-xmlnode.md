---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1341aaa149c3ad5ae4e3f9a54bec3eac99f7b05b886dc1a75b3068d24a4b482
title: XmlNode Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-dom/xmlnode/apex-classes-xml-dom-xmlnode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-xml-dom-xmlnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68adcd441b12d2fa494ff2c586a3985ed996f3d124febd3796129cba56fdcac9
products:
  - Salesforce Platform
---

# XmlNode Class

Use the `XmlNode` class to work with a node in an XML document.

## Namespace

[Dom](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-dom.md)

## XmlNode Methods

The following are methods for `XmlNode`. All are instance methods.

-   **[addChildElement(name, namespace, prefix)](#addchildelementname-namespace-prefix)**  


    Creates a child element node for this node.

-   **[addCommentNode(text)](#addcommentnodetext)**  


    Creates a child comment node for this node.

-   **[addTextNode(text)](#addtextnodetext)**  


    Creates a child text node for this node.

-   **[getAttribute(key, keyNamespace)](#getattributekey-keynamespace)**  


    Returns _namespacePrefix:attributeValue_ for the given key and key namespace.

-   **[getAttributeCount()](#getattributecount)**  


    Returns the number of attributes for this node.

-   **[getAttributeKeyAt(index)](#getattributekeyatindex)**  


    Returns the attribute key for the given index. Index values start at 0.

-   **[getAttributeKeyNsAt(index)](#getattributekeynsatindex)**  


    Returns the attribute key namespace for the given index.

-   **[getAttributeValue(key, keyNamespace)](#getattributevaluekey-keynamespace)**  


    Returns the attribute value for the given key and key namespace.

-   **[getAttributeValueNs(key, keyNamespace)](#getattributevaluenskey-keynamespace)**  


    Returns the attribute value namespace for the given key and key namespace.

-   **[getChildElement(name, namespace)](#getchildelementname-namespace)**  


    Returns the child element node for the node with the given name and namespace.

-   **[getChildElements()](#getchildelements)**  


    Returns the child element nodes for this node. This doesn't include child text or comment nodes.

-   **[getChildren()](#getchildren)**  


    Returns the child nodes for this node. This includes all node types.

-   **[getName()](#getname)**  


    Returns the element name.

-   **[getNamespace()](#getnamespace)**  


    Returns the namespace of the element.

-   **[getNamespaceFor(prefix)](#getnamespaceforprefix)**  


    Returns the namespace of the element for the given prefix.

-   **[getNodeType()](#getnodetype)**  


    Returns the node type.

-   **[getParent()](#getparent)**  


    Returns the parent of this element.

-   **[getPrefixFor(namespace)](#getprefixfornamespace)**  


    Returns the prefix of the given namespace.

-   **[getText()](#gettext)**  


    Returns the text for this node.

-   **[insertBefore(newChild, refChild)](#insertbeforenewchild-refchild)**  


    Inserts a new child node before the specified node.

-   **[removeAttribute(key, keyNamespace)](#removeattributekey-keynamespace)**  


    Removes the attribute with the given key and key namespace. Returns `true` if successful, `false` otherwise.

-   **[removeChild(childNode)](#removechildchildnode)**  


    Removes the given child node.

-   **[setAttribute(key, value)](#setattributekey-value)**  


    Sets the key attribute value.

-   **[setAttributeNs(key, value, keyNamespace, valueNamespace)](#setattributenskey-value-keynamespace-valuenamespace)**  


    Sets the key attribute value.

-   **[setNamespace(prefix, namespace)](#setnamespaceprefix-namespace)**  


    Sets the namespace for the given prefix.


### addChildElement(name, namespace, prefix)

Creates a child element node for this node.

#### Signature

`public Dom.XmlNode addChildElement(String name, String namespace, String prefix)`



#### Parameters

-   **_name_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The _name_ argument can't have a `null` value.
-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_prefix_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

#### Usage

-   If the _namespace_ argument has a non-`null` value and the _prefix_ argument is `null`, the namespace is set as the default namespace.
-   If the _prefix_ argument is `null`, Salesforce automatically assigns a prefix for the element. The format of the automatic prefix is `nsi`, where nsi includes the number _i_. If the _prefix_ argument is `''`, the namespace is set as the default namespace.

### addCommentNode(text)

Creates a child comment node for this node.

#### Signature

`public Dom.XmlNode addCommentNode(String text)`



#### Parameters

-   **_text_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The _text_ argument can't have a `null` value.

#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

### addTextNode(text)

Creates a child text node for this node.

#### Signature

`public Dom.XmlNode addTextNode(String text)`



#### Parameters

-   **_text_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The _text_ argument can't have a `null` value.

#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

### getAttribute(key, keyNamespace)

Returns _namespacePrefix:attributeValue_ for the given key and key namespace.

#### Signature

`public String getAttribute(String key, String keyNamespace)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_keyNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example

For example, for the `<xyz a:b="c:d" />` element:

-   `getAttribute` returns `c:d`
-   `getAttributeValue` returns `d`

### getAttributeCount()

Returns the number of attributes for this node.

#### Signature

`public Integer getAttributeCount()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getAttributeKeyAt(index)

Returns the attribute key for the given index. Index values start at 0.

#### Signature

`public String getAttributeKeyAt(Integer index)`



#### Parameters

-   **_index_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getAttributeKeyNsAt(index)

Returns the attribute key namespace for the given index.

#### Signature

`public String getAttributeKeyNsAt(Integer index)`



#### Parameters

-   **_index_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getAttributeValue(key, keyNamespace)

Returns the attribute value for the given key and key namespace.

#### Signature

`public String getAttributeValue(String key, String keyNamespace)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_keyNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Example

For example, for the `<xyz a:b="c:d" />` element:

-   `getAttribute` returns `c:d`
-   `getAttributeValue` returns `d`

### getAttributeValueNs(key, keyNamespace)

Returns the attribute value namespace for the given key and key namespace.

#### Signature

`public String getAttributeValueNs(String key, String keyNamespace)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_keyNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getChildElement(name, namespace)

Returns the child element node for the node with the given name and namespace.

#### Signature

`public Dom.XmlNode getChildElement(String name, String namespace)`



#### Parameters

-   **_name_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

### getChildElements()

Returns the child element nodes for this node. This doesn't include child text or comment nodes.

#### Signature

`public Dom.XmlNode[] getChildElements()`



#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)[]

### getChildren()

Returns the child nodes for this node. This includes all node types.

#### Signature

`public Dom.XmlNode[] getChildren()`



#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)[]

### getName()

Returns the element name.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNamespace()

Returns the namespace of the element.

#### Signature

`public String getNamespace()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNamespaceFor(prefix)

Returns the namespace of the element for the given prefix.

#### Signature

`public String getNamespaceFor(String prefix)`



#### Parameters

-   **_prefix_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNodeType()

Returns the node type.

#### Signature

`public Dom.XmlNodeType getNodeType()`



#### Return Value

Type: [Dom.XmlNodeType](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-enum-dom-xmlnodetype.md)

Uses `XmlNodeType` enum to return _COMMENT_, _ELEMENT_, or _TEXT_ as the node type.

### getParent()

Returns the parent of this element.

#### Signature

`public Dom.XmlNode getParent()`



#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

### getPrefixFor(namespace)

Returns the prefix of the given namespace.

#### Signature

`public String getPrefixFor(String namespace)`



#### Parameters

-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The _namespace_ argument can't have a `null` value.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getText()

Returns the text for this node.

#### Signature

`public String getText()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### insertBefore(newChild, refChild)

Inserts a new child node before the specified node.

#### Signature

`public Dom.XmlNode insertBefore(Dom.XmlNode newChild, Dom.XmlNode refChild)`



#### Parameters

-   **_newChild_**: Type: [Dom.XmlNode](#xmlnode-class) The node to insert.
-   **_refChild_**: Type: [Dom.XmlNode](#xmlnode-class) The node before the new node.

#### Return Value

Type: [Dom.XmlNode](#xmlnode-class)

#### Usage

-   If _refChild_ is `null`, _newChild_ is inserted at the end of the list.
-   If _refChild_ doesn't exist, an exception is thrown.

### removeAttribute(key, keyNamespace)

Removes the attribute with the given key and key namespace. Returns `true` if successful, `false` otherwise.

#### Signature

`public Boolean removeAttribute(String key, String keyNamespace)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_keyNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### removeChild(childNode)

Removes the given child node.

#### Signature

`public Boolean removeChild(Dom.XmlNode childNode)`



#### Parameters

-   **_childNode_**: Type: [Dom.XmlNode](#xmlnode-class)

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### setAttribute(key, value)

Sets the key attribute value.

#### Signature

`public Void setAttribute(String key, String value)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setAttributeNs(key, value, keyNamespace, valueNamespace)

Sets the key attribute value.

#### Signature

`public Void setAttributeNs(String key, String value, String keyNamespace, String valueNamespace)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_keyNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_valueNamespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setNamespace(prefix, namespace)

Sets the namespace for the given prefix.

#### Signature

`public Void setNamespace(String prefix, String namespace)`



#### Parameters

-   **_prefix_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

