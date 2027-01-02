---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c052cb6b560eed6eed200adec9616752d376a121ac738e77eaf86ea8fd85a5f9
title: Load JavaScript Files from Third-Party Endpoints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-third-party-js.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-third-party-js.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09ddbc46df90b76f74efad09b8d2540b51aec590449b1a3b44d1f83461f6d0ae
products:
  - AppExchange
---

# Load JavaScript Files from Third-Party Endpoints

Avoid dynamically loading third-party JavaScript files from content delivery networks (CDNs). Instead, load the code from the static resources folder of your package.

Dynamically loading third-party JavaScript files from CDNs or other third parties isn’t permitted for two reasons.

-   You must version your entire solution with a package version ID so that there’s a well-defined product to review and track. If your solution dynamically loads code from third-party endpoints, the externally managed code can change without the package version ID changing. The administrator and the Salesforce security review team aren’t made aware of the change.

    Salesforce can’t ensure that the third-party code continues to safeguard against the latest security vulnerabilities. To ensure that the code is subject to package version control, dynamically load the code from the static resources folder of your package. You can’t change packaged code without changing the package version ID. Plus, version ID changes signal to administrators and the AgentExchange security team that the code changed.

-   Dynamically loading code from a third-party endpoint grants that endpoint the ability to inject code into any Salesforce org in which the package is installed. Only dynamically load code from Salesforce approved CDNs, where Salesforce manages the code, rather than the partner.

At a high level, the solution is:

-   Save third-party JavaScript files in static resources.
-   Add the resources to your solution package.
-   Load each JavaScript file from a `$Resource` URL.

## Visualforce Example

These code snippets depict the security violation and how to fix it in Apex and for Lightning components in Aura. This Visualforce code isn’t secure because jQuery is loaded from a third-party source.

```apex
<apex:includescript value="https://code.jquery.com/jquery-3.2.1.min.js"/>
```

This Visualforce code is secure because it loads a version of jQuery from the static resources folder of your package using a `$Resource` URL.

```apex
<apex:includeScript value="{! $Resource.jQuery }"/>
```

## Aura Example

This Aura component code isn’t secure because jQuery is directly loaded from a third-party source.

```nolang
<aura:component>
   <ltng:require afterScriptsLoaded="{!c.initializeUI}"
   scripts="https://code.jquery.com/jquery-2.2.0.min.js”/>
<aura:component>
```

This Aura component code is secure because jQuery is loaded from the solution package and referenced as a static resource using a `$Resource` URL.

```nolang
<aura:component>
   <ltng:require afterScriptsLoaded="{!c.initializeUI}"
   scripts="{!$Resource.jsLibraries + '/jsLibOne.js'}"/>
<aura:component>
```

