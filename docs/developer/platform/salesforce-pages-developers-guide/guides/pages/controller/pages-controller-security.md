---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20710b413b241f898b4e4ca38325d73c104ad3c66391834c91a49f6763bafba6
title: Controller Class Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller/pages-controller-security.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d281e87b8405b7d4d3782fb44420fd0e7f01858ac0166379ffbb7b173d9e32
products:
  - Salesforce Platform
---

# Controller Class Security

Like other Apex classes, you can specify whether a user can execute methods in a custom controller or controller extension class based on the user's profile.

**note:** If you’ve installed a managed package in your org, you can set security only for the Apex classes in the package that are declared as `global` or for classes that contain methods declared as `webService`.

If users have the Author Apex permission, they can access all Apex classes in the associated organization, regardless of the security settings for individual classes.

Permission for an Apex class is checked only at the top level. For example, class A calls class B. User X has a profile that can access class A but not class B. User X can execute the code in class B, but only through class A; user X cannot invoke class B directly. Likewise, if a Visualforce page uses a custom component with an associated controller, security is only checked for the controller associated with the page. The controller associated with the custom component executes regardless of permissions.

To set Apex class security from the class list page:

[Set Apex Class Access from the Class List Page](https://help.salesforce.com/s/articleView?id=platform.code_apex_access_via_list.htm&type=5)

To set Apex class security from the class detail page: [Set Apex Class Access from the Class Detail Page](https://help.salesforce.com/s/articleView?id=platform.code_apex_access_via_detail.htm&type=5)

**See Also**  


-   [Security Tips for Apex and Visualforce Development](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/security/pages-security-tips-intro.md)

