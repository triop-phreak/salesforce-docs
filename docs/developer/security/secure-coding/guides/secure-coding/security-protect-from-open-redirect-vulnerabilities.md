---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 140310e7fb1740926ed2dbb5ce4e5ca80631a3ba61e04c9dbf38e009b51a12f3
title: Protect Your App from Open Redirect Vulnerabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/security-protect-from-open-redirect-vulnerabilities.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/security-protect-from-open-redirect-vulnerabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f74d6a6c594b96240d4eefb184425d46b09216552f47196923751ddb6d4bf84e
products:
  - Security
---

# Protect Your App from Open Redirect Vulnerabilities

Protect against open redirect vulnerabilities by following the security guidelines consistently across Visualforce, Aura, and Lightning Web Components.

## Follow Navigation Security Guidelines

-   Validate every redirected destination before navigation. Use multiple validation and security checks instead of relying on a single check.
-   Use only trusted destinations instead of trying to block malicious ones.
-   Use internal relative paths, such as `/lightning/...`, instead of full external URLs.
-   Treat values stored in the database as unreliable. Because database fields can be populated via APIs, imports, integrations, or user input, validate them before use.
-   Validate all inputs used for navigation, including URL parameters, `@api` properties, wire data, and page state. For example, a component can receive a URL through the Lightning Message Service and use it directly for navigation.

    `handleMessage(message) { window.location.href = message.redirectUrl;`

-   Treat `redirectUrl` as untrusted input and validate it before navigation to prevent redirects to malicious external websites.
-   Don’t rely on `NavigationMixin` for URL safety, as it doesn’t validate destinations automatically, especially with `standard__webPage`.

**note:** Validate all data sources used for navigation or redirection, such as URL query parameters, database fields, `@api` component properties, user input fields, page state `(CurrentPageReference)`, wire service data, Apex responses, and Lightning Message Service payloads.

## Secure Visualforce Pages

Secure your Visualforce pages by validating `PageReference` targets. Make sure that they point only to intended destinations and are validated. Don't use query parameters directly in a `PageReference` as users can control them and these parameters can then be used to redirect to external URLs.

```apex
// VULNERABLE
public PageReference redirect() {
    String url = ApexPages.currentPage().getParameters().get('redirectUrl');
    return new PageReference(url);
}

```

**note:** Always validate database fields. If an attacker can influence stored values, the redirect destination becomes attacker controlled.

```apex
// VULNERABLE
public PageReference redirect() {
    Account acc = [
        SELECT Redirect_URL__c
        FROM Account
        WHERE Id = :recordId
    ];
    return new PageReference(acc.Redirect_URL__c);
}

```

Restrict navigation to internal relative paths. Verify that the URL starts with a '/' character to reject external URLs before the redirect occurs. Here’s a secure `PageReference` validation.

```apex
public PageReference redirect() {
    String url = ApexPages.currentPage().getParameters().get('redirectUrl');

    // Reject navigation if the URL is blank or not a relative path
    if (String.isBlank(url) || !url.startsWith('/')) {
        ApexPages.addMessage(new ApexPages.Message(ApexPages.Severity.ERROR, 'Invalid redirect URL.'));
        return null;
    }
    return new PageReference(url);
}

```

## Secure Aura Components

Protect your Aura components from unauthorized `window.location` assignments. Avoid unvalidated attribute assignments because component attributes are influenced by external inputs and aren't validated before use. These attributes give navigation control to attackers and can redirect users to malicious sites.

```javascript
window.location.href = component.get('v.redirectUrl');
```

Verify that the destination is a relative URL before assignment. Verify that the URL starts with a '/' character to reject external URLs before the redirect occurs.

```javascript
// Enforce internal relative URLs
if (url && url.startsWith('/')) {
   window.location.href = url;
} else {
   // Display an error message or take corrective action
}

```

## Secure Lightning Web Components

Rely on platform-managed routing in LWC to eliminate the risks associated with manual URL handling. Treat data from `@api` properties or `CurrentPageReference.state` as untrusted because it originates from external sources. Don't use this data directly in a `standard__webPage` navigation type.

```javascript
//Vulnerable: Tainted @api Property Used for Navigation

@api redirectUrl;

this[NavigationMixin.Navigate]({
   type: 'standard__webPage',
   attributes: {
       url: this.redirectUrl
   }
});

```

Standard navigation types avoid direct URL handling entirely and rely on Salesforce platform-managed routing and access control. This eliminates the risk of open redirects caused by user-controlled URLs.

```javascript
// Preferred approach: Use platform-managed routing
this[NavigationMixin.Navigate]({
   type: 'standard__recordPage',
   attributes: {
       recordId: this.recordId,
       objectApiName: 'Account',
       actionName: 'view'
   }
});

```

If you require relative URLs, use a regex allowlist to restrict navigation to known internal paths, such as `/lightning/`, `/apex/`, or `/s/`.

```javascript
const ALLOWED_URL_PATTERNS = [
   /^\/lightning\//,
   /^\/apex\//,
   /^\/s\//
];

isValidInternalUrl(url) {
   return url &&
          url.startsWith('/') &&
          ALLOWED_URL_PATTERNS.some(pattern => pattern.test(url));
}

```

Avoid using `CurrentPageReference.state` values from URL parameters as these values are controlled by users. Direct navigation with these values can cause open redirect vulnerabilities.

```javascript
const redirectUrl = this.currentPageReference.state?.redirect;
```

## Use Secure Navigation Patterns

Implement these secure coding patterns and tooling practices to eliminate open redirect vulnerabilities and protect your users.

-   To allow only internal Salesforce routes, restrict navigation to relative URLs.

    ```javascript
    if (!url || !url.startsWith('/')) {
       // Reject navigation
       return;
    }
    
    ```

-   Restrict navigation to specific internal paths or modules by using a regex allowlist. For example, allow only `/lightning/`, `/apex/`, or `/s/` routes.
-   Eliminate attacker influence over the redirect destination by hard coding targets that don't depend on user input.
-   Reduce open redirect risks by using platform-managed routing. Avoid `standard__webPage` whenever possible. Use standard types, such as `standard__recordPage`, `standard__objectPage`, and `standard__navItemPage`.
-   Secure your navigation by combining these validation layers:

    -   Null or empty checks: Verify that data exists before processing.
    -   Input type validation: Perform string and format checks.
    -   Relative URL enforcement: Ensure URLs start with /.
    -   Allowlist validation: Use when specific paths are required.
    -   Security logging: Log rejected navigation attempts for review.
-   Use static analysis tools, such as [Salesforce Code Analyzer](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/migrate.html), as part of your security review process. Perform manual validation to confirm data flow and eliminate false positives.

**note:** Don't rely on static analysis tools exclusively.

