---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 695a471e6c81d88d7488432872e7ea026c6b90b673711663c6db43260084ac20
title: ismodule Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/isml/b2c-ismodule.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-ismodule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 679aba38ea304979b623f161009df4486a42cad3d2f2b217047031d8a14de0ad
products:
  - B2C Commerce
---
# ismodule Element

Declare custom tags in your templates.

**note:** For Storefront Reference Architecture (SFRA) implemenations, this tag is primarily used for content assets.

## Syntax

```
<ismodule
  template  = template_path \\required
  name      = tag_name      \\required
  attribute = attr_name     \\0 or more
/>
```

- template = template_path

  - : _Allowed data type:_ string or expression.

    Defines a path and a name for the template implementing the tag. Relative paths are expanded from the server's template root directory.

    Template file names and folder names can't contain spaces.

- name= tag_name

  - : _Allowed data type:_ string. Expression isn't allowed.

    `tag_name` is the name of the custom tag. Custom tags are always declared without the _is_ prefix, for example, _mytag._ However, when using the custom tag in a template, you must include the _is_ prefix like this: `<ismytag>`. Custom tags can use either case.

- attribute = attr_name

  - : _Allowed data type:_ string. Expression isn't allowed.

    Specifies attributes you want your custom tag to have. The number of attributes is unlimited, but attributes aren’t required.

    Because all attribute names stored in the Pipeline Dictionary are lowercase, use lowercase names in the definitions.

## Purpose

The declaration can be located anywhere in the template, as long as it appears before the first usage of the declared tag. Multiple declarations of the same tag don't interrupt template processing, the last one is used. Optionally, define a custom tag in an included template and use it afterward in the including template.

Custom tags can be used like any other tags. In fact, a custom tag is an included template that can have user-defined attributes. Therefore, every custom tag definition is stored in a separate file. This method is similar to an include template.

Custom tag attributes are slightly restricted and generalized in their behavior and syntax, as follows:

- They can be strings or expressions that are converted to strings during run time.
- They’re always optional. During run time, the template processor doesn't check if attributes are missing. If needed, code a check explicitly.
- They can be accessed in the definition template simply by name. This method is similar to how user-defined variables are accessed.

## Examples

This first example demonstrates the declaration, the implementation, and the application of a custom tag `bgcolor`, which is used for inserting colored backgrounds.

Before you can use a custom tag in a template, it must be declared in the same template (`sample1.isml`). The tag declaration must include a reference to a separate template file (`background.isml`) containing the actual code of the tag. In this case, the `background.isml` file has been stored in a separate folder named TagExtension.

Here’s the content of the `sample1.isml` file:

```
<!--- tag declaration --->
<ismodule template = "TagExtension/background.isml"
name = "bgcolor"
attribute = "color">
<!--- tag usage --->
<isbgcolor color = "green">
```

And here, the contents of the background.isml file:

```
<!--- tag implementation --->
<isif condition="${color != null}">
<img src="${URLUtils.webRoot() + 'images/background_' + color + '.gif'}">
<iselse>
<img src="${URLUtils.webRoot() + 'images/background_default.gif'}">
</isif>
```

This second example is from the Reference Application, and uses the Pipeline Dictionary.

Here’s the section within `checkout_address.isml` that references the `step` attribute, which keeps track of a customer's progress during checkout.

```
<ismodule
	template="cart/checkout_progressindicator"
	name="checkoutprogressindicator"
	attribute="step">
```

The template it refers to, containing the actual code of the tag, is `cart/checkout_progressindicator.isml`. This template uses the Pipeline Dictionary to track the step value:

```
<div class="checkoutprogressindicator">
	<isif condition="${pdict.step == '1'}">
		<isset name="step1state" value="active" scope="PAGE">
		<isset name="step2state" value="inactive" scope="PAGE">
		<isset name="step3state" value="inactive" scope="PAGE">
		<isset name="step4state" value="inactive" scope="PAGE">
	<iselseif condition="${pdict.step == '2'}">
		<isset name="step1state" value="inactive" scope="PAGE">
		<isset name="step2state" value="active" scope="PAGE">
		<isset name="step3state" value="inactive" scope="PAGE">
		<isset name="step4state" value="inactive" scope="PAGE">
	<iselseif condition="${pdict.step == '3'}">
		<isset name="step1state" value="inactive" scope="PAGE">
		<isset name="step2state" value="inactive" scope="PAGE">
		<isset name="step3state" value="active" scope="PAGE">
		<isset name="step4state" value="inactive" scope="PAGE">
	<iselseif condition="${pdict.step == '4'}">
		<isset name="step1state" value="inactive" scope="PAGE">
		<isset name="step2state" value="inactive" scope="PAGE">
		<isset name="step3state" value="inactive" scope="PAGE">
		<isset name="step4state" value="active" scope="PAGE">
	<iselse>
		<isset name="step1state" value="inactive" scope="PAGE">
		<isset name="step2state" value="inactive" scope="PAGE">
		<isset name="step3state" value="inactive" scope="PAGE">
		<isset name="step4state" value="inactive" scope="PAGE">
	</isif>
```
