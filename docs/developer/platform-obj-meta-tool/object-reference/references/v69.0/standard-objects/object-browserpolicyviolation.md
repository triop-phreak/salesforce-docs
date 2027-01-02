---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98a5d50d304adec9634bdc52dcd01c476479756a1871599ebf0deb57a3cc04f2
title: BrowserPolicyViolation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-browserpolicyviolation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-browserpolicyviolation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7640a11c700fee5b0cdf5c0d2f47671da08ac18197193537b96e75dde9af49b2
products:
  - Salesforce Platform
---

# BrowserPolicyViolation

Represents a violation that occurred within the last seven days related to the Trusted URLs and Trusted URLs for External Redirects allowlists. These violations include blocked resource requests based on your content security policy (CSP) and blocked redirections.

We recommend that you manage this object through the Trusted URL and Browser Policy Violations list in Setup. See [Manage Trusted URL and Browser Policy Violations](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_csp_violations.htm&type=5) in Salesforce Help.

To see detailed information about the captured CSP violations for your org, use the CSP Violation Event Type.

To understand when Salesforce captures blocked redirections, see [External Redirection Restrictions in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_external_redirections_understand.htm) in Salesforce Help. For detailed information about each blocked redirection, use the Blocked Redirect Event Type.

When you delete a BrowserPolicyViolation, only the logged event is removed. If your allowlists still block those requests, a new BrowserPolicyViolation is generated the next time a matching request occurs.

To help you manage the list, a daily process deletes violations that haven’t occurred within the last seven days. To track browser policy violations over time, schedule daily queries of the Blocked Redirect and CSP Violations event types.

**note:** To help preserve performance, Salesforce uses throttling, a technique that limits the number of generated violations when the volume is exceptionally high. Therefore, if your org generates a high volume of violations over a short period of time, some of those violations can fail to generate a BrowserPolicyViolation.

## Version

Introduced in API version 61.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with the Customize Application and Modify All Data permissions can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name of the violation.

Only users with View DeveloperName or View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language for the blocked request.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Master label for this violation.

### UntrustedUrl

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The URL associated with the blocked request, without the path. For example, if a blocked requested resource is an image with the URL `https://www.example.com/images/image1.png`, the `UntrustedUrl` is `https://www.example.com`.

### ViolationContext

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If the `ViolationType` is `img-src (image)`, `font-src (fonts)`, or `frame-src (iframe content)`, the content security policy (CSP) context for the request. The CSP context controls which pages can load content from a CspTrustedSite.
- **Possible values:**
  - **Lightning** — Lightning — The blocked request is related to a Lightning Experience page.
  - **Not Applicable** — Not Applicable — `ViolationContext` isn’t applicable to this violation. For example, violations with a `ViolationType` of `Redirection`.

### ViolationImpact

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** The impact of this violation. Possible values are:

- `Blocked`–The policy was enforced and prevented the resource from loading. The impact of blocked redirections and malformed URLs is always `Blocked`.
- `Reported`–This violation is blocked only after stricter CSP settings are configured.
 For example, some resource requests associated with the `frame-src`, `font-src`, and `img-src` `ViolationType` are blocked only when the Adopt updated CSP directives setting is enabled in Session Settings.

### ViolationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The violation type.
- **Possible values:**
  - **img-src** — img-src — At least one request to load an image file from the URL was blocked because the `UntrustedUrl` isn’t a [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md) object with this CSP directive.
  - **font-src** — font-src — At least one request to load a font from the URL was blocked because the `UntrustedUrl` isn’t a [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md) object with this CSP directive.
  - **frame-src** — frame-src — At least one request to load content in an iframe that originated from the URL was blocked because the `UntrustedUrl` isn’t a [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md) object with this CSP directive.
  - **MalformedUrl** — MalformedUrl — At least one redirection to this URL failed because the `UntrustedUrl` is malformed.
  - **Redirect** — Redirect — At least one redirection to this URL was blocked because the `UntrustedUrl` isn’t a [RedirectWhitelistUrl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-redirectwhitelisturl.md) object.

