---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0d5cbdcfd0c36766b169869614ef3d7c63d0b3c911b0e890d3d01393ed52f681
title: DataWeave Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-functions.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-functions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bb4eae8bf6b56cdf1cc58bf83c641cdca14ae3ef3c3a0e126b07484c7fb306c0
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# DataWeave Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

DataWeave functions are packaged in modules.

Functions in the Core (`dw::Core`) module are imported automatically into your DataWeave scripts. To
use other modules, you need to import the module or functions you want to use by adding the import
directive to the head of your DataWeave script, for example:

- `import dw::core::Strings`

- `import camelize, capitalize from dw::core::Strings`

- `import * from dw::core::Strings`

The way you import a module impacts the way you need to call its functions from a DataWeave script.
If the directive does not list specific functions to import or use `* from` to import all functions
from a function module, you need to specify the module when you call the function from your script.
For example, this import directive does not identify any functions to import from the String module,
so it calls the `pluralize` function like this: `Strings::pluralize("box")`.

Transform

```dataweave
%dw 2.0
import dw::core::Strings
output application/json
---
{ 'plural': Strings::pluralize("box") }
```

The next example identifies a specific function to import from the String module, so it can call the
method like this: `pluralize("box")`.

Transform

```dataweave
%dw 2.0
import pluralize from dw::core::Strings
output application/json
---
{ 'plural': pluralize("box") }
```

The next example imports all functions from the String module, so it can call the method like this:
`pluralize("box")`.

Transform

```dataweave
%dw 2.0
import * from dw::core::Strings
output application/json
---
{ 'plural': pluralize("box") }
```

## DataWeave Modules

- [Arrays (dw::core::Arrays)](https://docs.mulesoft.com/dataweave/latest/dw-arrays)

- [Binaries (dw::core::Binaries)](https://docs.mulesoft.com/dataweave/latest/dw-binaries)

- [Coercions (dw::util::Coercions)](https://docs.mulesoft.com/dataweave/latest/dw-coercions)

- [Core (dw::Core)](https://docs.mulesoft.com/dataweave/latest/dw-core)

- [DataFormat (dw::extension::DataFormat)](https://docs.mulesoft.com/dataweave/latest/dw-dataformat)

- [Dates (dw::core::Dates)](https://docs.mulesoft.com/dataweave/latest/dw-dates)

- [Diff (dw::util::Diff)](https://docs.mulesoft.com/dataweave/latest/dw-diff)

- [Dtd (dw::xml::Dtd)](https://docs.mulesoft.com/dataweave/latest/dw-dtd)

- [Encryption (dw::Crypto)](https://docs.mulesoft.com/dataweave/latest/dw-crypto)

- [Math (dw::util::Math)](https://docs.mulesoft.com/dataweave/latest/dw-math)

- [Mime (dw::module::Mime)](https://docs.mulesoft.com/dataweave/latest/dw-mime)

- [Mule (dw::Mule)](https://docs.mulesoft.com/dataweave/latest/dw-mule)

- [Multipart (dw::module::Multipart)](https://docs.mulesoft.com/dataweave/latest/dw-multipart)

- [Numbers (dw::core::Numbers)](https://docs.mulesoft.com/dataweave/latest/dw-numbers)

- [Objects (dw::core::Objects)](https://docs.mulesoft.com/dataweave/latest/dw-objects)

- [Periods (dw::core::Periods)](https://docs.mulesoft.com/dataweave/latest/dw-periods)

- [Runtime (dw::Runtime)](https://docs.mulesoft.com/dataweave/latest/dw-runtime)

- [Strings (dw::core::Strings)](https://docs.mulesoft.com/dataweave/latest/dw-strings)

- [System (dw::System)](https://docs.mulesoft.com/dataweave/latest/dw-system)

- [Timer (dw::util::Timer)](https://docs.mulesoft.com/dataweave/latest/dw-timer)

- [Tree (dw::util::Tree)](https://docs.mulesoft.com/dataweave/latest/dw-tree)

- [Types (dw::core::Types)](https://docs.mulesoft.com/dataweave/latest/dw-types)

- [URL (dw::core::URL)](https://docs.mulesoft.com/dataweave/latest/dw-url)

- [Values (dw::util::Values)](https://docs.mulesoft.com/dataweave/latest/dw-values)

## Function Signatures

Each DataWeave function in the DataWeave Reference is identified by its function signature. A
function specifies a function name, zero or more parameters, and a return type.

Basic syntax of a two-parameter function signature:

`function(parameterType,parameterType): returnType`

For example, the signature `contains(String, String): Boolean` for the `contains` function has two
parameters, each of which accepts a value of the String type. The function returns a Boolean value.

Parameters in the function signature correspond, _in order_, to their named parameters, which are
described in Parameters tables for each signature. For example, in
[contains(String, String): Boolean](https://docs.mulesoft.com/dataweave/latest/dw-core-functions-contains#contains2), the Parameters table
indicates that `text` is the first parameter and `toSearch` is the second.

Many DataWeave functions are overloaded to handle different data types. There is a unique function
signature for each variant of the function. For example, [isEmpty](https://docs.mulesoft.com/dataweave/latest/dw-core-functions-isempty) is
overloaded to support an input value of an Array, String, Object, or Null type.

For more information on the data types, see [Type System](https://docs.mulesoft.com/dataweave/latest/dataweave-type-system).

### Type Parameters in Function Signatures

Function signatures can contain type parameters, which are similar to generics in some programming
languages. For example, the `Array<T>` in `contains(Array<T>, Any): Boolean` indicates that the
array can contain elements of any type (`T`) that DataWeave supports. By contrast, an array of a
specific type or types specifies the type, for example, `Array<String>`, `Array<Number>`, or for
both types `Array<String|Number>`.

### Function Types in Function Signatures

Functions can be passed as arguments. Some parameters within function signatures are function types
that take one or more parameters of the form `parameterName:Type` and have a return type
(`→ ReturnType`). For example, the function type `(item: T, index: Number) → R)` is a parameter type
of the [map](https://docs.mulesoft.com/dataweave/latest/dw-core-functions-map) function
(`map(Array<T>, (item: T, index: Number) → R): Array<R>`). The function type accepts a value of any
type `T` and a value of type Number, which serve as parameters to return a value of type `R`.

## See Also

[Functions](https://docs.mulesoft.com/dataweave/latest/dataweave-language-guide#functions)

[About DataWeave](https://docs.mulesoft.com/dataweave/latest/)

[DataWeave Quickstart](https://docs.mulesoft.com/dataweave/latest/dataweave-quickstart)
