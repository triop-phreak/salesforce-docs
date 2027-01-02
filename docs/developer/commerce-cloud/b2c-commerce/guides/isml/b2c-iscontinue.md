---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0125de2e16016f766f6d8f3f79aa957c64c2330f458abe77aa59d87ee2def4eb
title: iscontinue Element
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/isml/b2c-iscontinue.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-iscontinue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a0dbd7f11f9fd03f65ffc571ad596d75d4949f4b94ebd4822a9ae8e1d60aa83
products:
  - B2C Commerce
---
# iscontinue Element

Stop processing the current item in the loop and start the next item in loop.

## Syntax

```
<iscontinue/>
```

## Purpose

The `<iscontinue>` tag differs from the `<isnext>` tag in that isnext just moves the iterator forward one and continues processing next line of code. `<iscontinue>` breaks out of the processing and then moves to top of loop to start processing again, if there are other items to process.

`<iscontinue/>` can be used only within an `<isloop>... </isloop>` loop structure. It's similar to "continue" in Java.

## Example

The following SiteGenesis example shows how to use `<iscontinue/>` to filter out the Gift Certificate payment method that is used later in the checkout process:

```
		<div class="payment-method-options">
			<isloop items="${pdict.CurrentForms.billing.paymentMethods.selectedPaymentMethodID.options}" var="paymentMethodType">

				<iscomment>Ignore GIFT_CERTIFICATE method, GCs are handled separately before other payment methods.</iscomment>
				<isif condition="${paymentMethodType.value.equals(dw.order.PaymentInstrument.METHOD_GIFT_CERTIFICATE)}"><iscontinue/></isif>

				<div class="form-row">
					<isset name="radioID" value="${paymentMethodType.value}" scope="page"/>
					<label for="is-${radioID}"><isprint value="${Resource.msg(paymentMethodType.label,'forms',null)}"/>:</label>

					<isif condition="${paymentMethodType.checked || (!empty(pdict.selectedPaymentID) && paymentMethodType.htmlValue == pdict.selectedPaymentID)}">
						<input type="radio" checked="checked" class="input-radio" name="${pdict.CurrentForms.billing.paymentMethods.selectedPaymentMethodID.htmlName}" value="${paymentMethodType.htmlValue}" id="is-${radioID}" />
					<iselse>
						<input type="radio" class="input-radio" name="${pdict.CurrentForms.billing.paymentMethods.selectedPaymentMethodID.htmlName}" value="${paymentMethodType.htmlValue}" id="is-${radioID}" />
					</isif>
				</div>

			</isloop>
		</div>
```
