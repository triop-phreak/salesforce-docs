---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e4159871c9655fc7cf0215f0c81f76c57910817caf2a7f890f7e247d1571420
title: Verifying SAML Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/verify-saml-info-task.md
canonical_url: https://docs.mulesoft.com/access-management/verify-saml-info-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e568b90ba992c899fa5c6d3ba478dfcb7253e2b1efa38ca3dffd46182e1851a
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Verifying SAML Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

During verification of SAML information, if you determine that information requires a change, log in
to the MuleSoft Support Portal and submit a request.

1.  In Anypoint Platform, click Access Management > External Identity.

2.  From Identity Management, select SAML 2.0.

    Your SAML 2.0 configuration appears.

3.  Verify that the group\_attribute value is set to the correct attribute name.

    In the following example of a SAML assertion, the group\_attribute is "memberOf":

    ```xml
    <saml:Attribute NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic" Name="memberOf">
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=jira-users,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=confluence-users,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=mule-community,ou=groups,dc=muleforge,dc=org</saml:AttributeValue>
      <saml:AttributeValue xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">cn=SR-User,ou=Groups,dc=muleforge,dc=org</saml:AttributeValue>
    </saml:Attribute>
    ```

## See Also

[MuleSoft Support Portal](https://www.mulesoft.com/support-login)
