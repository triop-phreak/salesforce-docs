---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8efcee36633c46b9be67734fe0d1fddb82be30e1b0265c475173cd1a2648e721
title: Other Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-other-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-other-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94f97d88c216ce788d48453f931c2e0285d2791280206a300da545a5410f622c
products:
  - AppExchange
---

# Other Considerations

These topics cover additional guidance from the DataWeave Secure Coding Guidelines. They apply to related runtimes outside the Flow connector context, or are awareness items worth noting for future releases.

## Patterns from Related Runtimes

These items describe DataWeave functions that exist in related runtimes but aren't typical in the Flow connector context.

**Flow invocation via Mule::lookup.** Mule::lookup(flowName, payload, timeout) invokes flows by name and is deprecated in MuleSoft (use Flow Ref with the target attribute instead). If your connector uses this pattern in another runtime context, validate the flow name against an allowlist before invocation to prevent unintended flows from running.

## Theoretical and Future Risks

These items describe theoretical risks or apply to future framework capabilities.

**Time-of-check, time-of-use (TOCTOU).** "Time-of-check, time-of-use" describes a window between validating remote content and using it. As a best practice, read a URL once into a variable and reuse the variable for validation and processing.

**OAuth 2.0 implicit grant.** defineOAuth2Connection() with grantType: "implicit" returns the access token directly in the redirect URI's URL fragment. That token can leak through browser history, Referer headers, or third-party scripts on the consent page. OAuth 2.1 deprecates the implicit grant, and OAuth-based connections aren't part of the current Flow connector framework GA scope. If OAuth is added in a future release, use grantType: "authorizationCode" with PKCE, not the implicit grant.

