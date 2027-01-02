---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a355f425db082bddc7549129f4ff4356799822b04bcc26357179d986a0305dd9
title: Checkout Management App Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d67c601187883b123c5b3ea83fb5ac93c86a6d41b2738eb0b0cd76a49cbcc68c
products:
  - AppExchange
---

# Checkout Management App Best Practices

Follow these guidelines and best practices when you use the Checkout Management App (CMA).

**Audience:** ISV Partners Using the Checkout Management App

-   Install the CMA in a Salesforce org where the License Management App (LMA) is already installed. Usually, it’s your partner business org. If the LMA isn’t installed in your org, you can’t install the CMA.
-   Don’t edit data in managed fields on the subscription plan, subscription, invoice, or transaction object records. The CMA syncs Stripe data in a one-way, read-only manner, so changes that you make aren’t reflected in Stripe. To update subscription plan, subscription, invoice, invoice item, or transaction data, use the Stripe dashboard or API.
-   Review and customize notification templates before enabling them. By adding your logo and tailoring template content to reflect your company’s identity, you set yourself apart from other offerings on AgentExchange. Customizing takes only a couple of minutes and doesn’t require any coding.

**See Also**  


-   [Modify a Notification Template in the Checkout Management App](https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-email.md)

